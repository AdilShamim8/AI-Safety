// Engine: the cumulative checkpoint — section order and progress, the
// competency report, the pass gate on clean answers, remediation on weak skills.
import { test } from 'node:test';
import assert from 'node:assert';
import { core, loadScript } from './harness.mjs';

const eq = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);

function mc(id, concept, level, correctIndex = 0) {
  return { id, concept, level, difficulty: 3, type: 'mc', day: 'day-07', prompt: `p ${id}`, feedback: 'f'.repeat(90),
    choices: [{ text: 'a', correct: correctIndex === 0 }, { text: 'b', correct: correctIndex === 1 }, { text: 'c', correct: correctIndex === 2 }] };
}
const SECTIONS = ['retrieval', 'compare', 'debug', 'design', 'practical'];
const ITEMS = [];
SECTIONS.forEach((s, i) => { for (let k = 0; k < 3; k++) ITEMS.push(mc(`d07-${s}-${k}`, ['alpha', 'beta', 'gamma'][k], ['recall', 'application', 'analysis'][i % 3])); });
// extra items on the same skills for remediation, in the day-02 bank
const D02 = ['alpha', 'beta', 'gamma'].flatMap((c) => [0, 1].map((k) => ({ ...mc(`d02-${c}-${k}`, c, 'recall'), day: 'day-02' })));
const CP = { schema: 1, id: 'day-07', title: 'Foundation mastery checkpoint', covers: ['day-02'],
  sections: SECTIONS.map((s, i) => ({ id: s, title: s, items: ITEMS.slice(i * 3, i * 3 + 3).map((x) => x.id) })),
  passFraction: 0.8, report: { title: 'Foundation competency report' } };

function engine() {
  const { A, ctx } = core();
  for (const f of ['js/core/scheduler.js', 'js/core/mastery.js', 'js/core/grading.js', 'js/core/select.js', 'js/core/activity.js', 'js/core/checkpoint.js']) loadScript(ctx, f);
  ctx.ACADEMY_DEFINE('bank.day-02', { schema: 1, day: 'day-02', items: D02 });
  ctx.ACADEMY_DEFINE('bank.day-07', { schema: 1, day: 'day-07', items: ITEMS });
  ctx.ACADEMY_DEFINE('checkpoint.day-07', CP);
  ctx.ACADEMY_DEFINE('path', { days: [{ id: 'day-07', kind: 'checkpoint' }, { id: 'day-02', kind: 'lesson' }] });
  ctx.ACADEMY_DEFINE('manifest', { concepts: { alpha: 'day-02', beta: 'day-02', gamma: 'day-03' } });
  A.store.init();
  return A;
}

// Run the whole checkpoint; answers() returns the response for each item in order.
function run(A, decide) {
  let cur = A.checkpoint.begin('day-07');
  const seen = [];
  let report = null, guard = 0;
  while (cur && guard++ < 50) {
    seen.push([cur.section.id, cur.item.id]);
    const r = A.activity.answer(cur.item.id, cur.item, decide(cur.item, seen.length), { source: 'checkpoint' });
    report = A.checkpoint.answer('day-07', r);
    cur = A.checkpoint.current('day-07');
  }
  assert.ok(guard < 50, 'the checkpoint terminates');
  return { seen, report };
}

test('a checkpoint runs its sections in order, three items each, and records every answer as an attempt', () => {
  const A = engine();
  assert.strictEqual(A.checkpoint.status('day-07'), 'new');
  const { seen, report } = run(A, () => 0);
  eq(seen.map((s) => s[0]), SECTIONS.flatMap((s) => [s, s, s]), 'sections in the fixed order');
  assert.strictEqual(seen.length, 15);
  assert.strictEqual(report.of, 15);
  assert.strictEqual(A.store.get().log.filter((e) => e.source === 'checkpoint').length, 15);
  assert.strictEqual(A.store.get().days['day-07'].assessment.checkpoint, true);
});

test('all clean → passed: every section, the gate on the clean fraction, and no remediation', () => {
  const A = engine();
  const { report } = run(A, () => 0);
  assert.strictEqual(report.passed, true);
  eq(report.sections.map((s) => [s.clean, s.of]), SECTIONS.map(() => [3, 3]));
  eq(report.remediation, []);
  eq(report.weak, []);
  eq([report.interval.lo, report.interval.hi], [0.796111, 1], 'Wilson 15/15 at z = 1.96, as the package computes it');
  assert.strictEqual(A.checkpoint.dayTeaching('gamma'), 'day-03', 'the report links a weak skill to the day that teaches it');
});

test('weak skills are named per section and per concept, and each gets a DIFFERENT item queued for remediation; a hint is not clean', () => {
  const A = engine();
  // every gamma item wrong plus one more miss: 11 of 15 clean fails the 0.8 gate
  const { report } = run(A, (item, n) => {
    if (item.concept === 'gamma') return 1;
    return n === 2 ? 1 : 0;
  });
  assert.strictEqual(report.passed, false, '11 of 15 clean is below 0.8');
  eq(report.failedSections, SECTIONS, 'every section carries a gamma item, so every section is named');
  eq(report.weak, ['gamma']);
  // five gamma misses → five queued remediations (one per missed item), all different items
  assert.strictEqual(report.remediation.length, 5);
  assert.strictEqual(new Set(report.remediation).size, 5, 'no item assigned twice');
  const st = A.store.get();
  assert.strictEqual(st.remediation.filter((r) => !r.resolvedAt).length, 6, 'queued answer by answer: the five gamma misses and the beta one');
  st.remediation.forEach((r) => assert.notStrictEqual(r.assigned[0], r.failedItem, 'never the failed item again'));
  assert.ok(st.days['day-07'].completedAt === undefined, 'no artifact yet → the day is not complete');
  // hinted answers: unassisted means a hinted correct answer is not clean
  const B = engine();
  const { report: r2 } = run(B, (item, n) => 0);
  assert.strictEqual(r2.passed, true);
  const C = engine();
  let cur = C.checkpoint.begin('day-07');
  const r = C.activity.answer(cur.item.id, cur.item, 0, { source: 'checkpoint', hinted: true });
  C.checkpoint.answer('day-07', r);
  eq(C.store.get().days['day-07'].checkpoint.results[0], { itemId: 'd07-retrieval-0', concept: 'alpha', level: 'recall', correct: true, clean: false, section: 0 });
});

test('reset clears the run and the assessment record', () => {
  const A = engine();
  run(A, () => 0);
  A.checkpoint.reset('day-07');
  assert.strictEqual(A.checkpoint.status('day-07'), 'new');
  assert.strictEqual(A.store.get().days['day-07'].assessment, undefined);
  assert.strictEqual(A.checkpoint.current('day-07'), null);
});
