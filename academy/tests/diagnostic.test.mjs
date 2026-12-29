// Engine: the prerequisite diagnostic — adaptive order inside each task,
// the profile with Wilson intervals and routing, and honest mode advice.
import { test } from 'node:test';
import assert from 'node:assert';
import { core, loadScript } from './harness.mjs';

const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);

// Five tasks, six items each at difficulties 1..5 (one repeated), 5 items asked per task.
const DOMS = ['A', 'B', 'C', 'D', 'E'];
const ITEMS = [];
DOMS.forEach((d) => {
  for (let k = 1; k <= 6; k++) {
    ITEMS.push({
      id: `diag-${d.toLowerCase()}-${k}`, domain: d, concept: '__diagnostic__', level: 'recall',
      difficulty: Math.min(k, 5), type: 'tf', day: 'diagnostic',
      prompt: `Task ${d} item ${k}`, feedback: 'f'.repeat(90), answer: k % 2 === 0, hint: 'h',
    });
  }
});
const META = {
  schema: 1, title: 'Prerequisite diagnostic',
  domains: DOMS.map((d) => ({ id: d, name: `Task ${d}`, refresher: 'R' + DOMS.indexOf(d) + 1, refreshers: ['R' + (DOMS.indexOf(d) + 1)], items: [] })),
  stages: [{ id: 'probe', items: 2, advanceIf: 1 }, { id: 'core', items: 3 }],
  thresholds: { secure: 0.8, shaky: 0.5 },
  modeAdvice: { secure: 'Standard.', shaky: 'Essential for days that lean on the shaky task.', refresher: 'Take the refresher first; Essential mode.' },
  report: { title: 'Personalized learning profile' },
};

function engine() {
  const { A, ctx } = core();
  for (const f of ['js/core/scheduler.js', 'js/core/mastery.js', 'js/core/grading.js', 'js/core/select.js', 'js/core/activity.js', 'js/core/diagnostic.js']) loadScript(ctx, f);
  ctx.ACADEMY_DEFINE('diagnostic', META);
  ctx.ACADEMY_DEFINE('bank.diagnostic', { schema: 1, day: 'diagnostic', items: ITEMS });
  A.store.init();
  return A;
}

// Answer every item "right" (the tf answer) or "wrong".
function run(A, right) {
  const picked = [];
  let n = A.diagnostic.begin() && A.diagnostic.next();
  let guard = 0;
  while (n && guard++ < 100) {
    picked.push(n.item.id);
    const response = right ? n.item.answer : !n.item.answer;
    const r = A.activity.answer(n.item.id, n.item, response, { source: 'diagnostic' });
    A.diagnostic.answer(n, r);
    n = A.diagnostic.next();
  }
  assert.strictEqual(guard < 100, true, 'the diagnostic terminates');
  return picked;
}

test('the order is adaptive inside each task and never repeats an item', () => {
  const A = engine();
  const allRight = run(A, true);
  assert.strictEqual(allRight.length, 25, 'two probe + three core items per task, five tasks');
  // all right: the first item of task A sits at difficulty 3 (ties → the lowest id), then 4, 5, 5, 5
  const a = allRight.slice(0, 5).map((id) => ITEMS.find((i) => i.id === id).difficulty);
  // (the fixture's difficulty-5 pair is exhausted, so the fifth pick is the best left: 2)
  same(a, [3, 4, 5, 5, 2], 'a correct answer asks for a harder item');
  assert.strictEqual(new Set(allRight).size, 25, 'no item twice');
  A.store.reset ? A.store.reset() : null;
  const B = engine();
  const allWrong = run(B, false);
  const b = allWrong.slice(0, 5).map((id) => ITEMS.find((i) => i.id === id).difficulty);
  // (1 is exhausted with the rest, so the last two picks are what is left: 4 then 5)
  same(b, [3, 2, 1, 4, 5], 'a wrong answer asks for an easier item');
});

test('the profile scores each task with a Wilson interval, levels it, routes to refreshers and advises a mode', () => {
  const A = engine();
  run(A, false);
  const p = A.diagnostic.profile();
  assert.strictEqual(p.rows.length, 5);
  same([p.rows[0].correct, p.rows[0].of, p.rows[0].level], [0, 5, 'refresher']);
  same([p.overall.correct, p.overall.of, p.overall.lo, p.overall.hi], [0, 25, 0, 0.133196], 'Wilson 0/25 (the package\'s z = 1.96)');
  same(p.refreshers, ['R1', 'R2', 'R3', 'R4', 'R5']);
  assert.strictEqual(p.advisedMode, 'essential');
  assert.match(p.modeAdvice, /refresher/i);
  const st = A.store.get();
  assert.strictEqual(st.profile.diagnostic.status, 'done');
  assert.strictEqual(st.settings.mode, 'standard', 'advice never switches the mode');
  assert.strictEqual(st.log.filter((e) => e.source === 'diagnostic').length, 25, 'every answer is a real recorded attempt');
  const text = A.diagnostic.reportText(p);
  assert.match(text, /Personalized learning profile/);
  assert.match(text, /Task A — Task A: 0\/5/);
});

test('thresholds separate secure, shaky and refresher; a retake resets cleanly', () => {
  const A = engine();
  let i = 0;
  let n = A.diagnostic.begin() && A.diagnostic.next();
  while (n) {
    // in each task of five: alternate so that task A scores 5/5, B 3/5, C 1/5 …
    const d = DOMS.indexOf(n.domain.id);
    const k = n.position % 5;
    const wantRight = d === 0 || (d === 1 && k < 3) || (d === 2 && k < 1);
    const r = A.activity.answer(n.item.id, n.item, wantRight ? n.item.answer : !n.item.answer, { source: 'diagnostic' });
    A.diagnostic.answer(n, r);
    n = A.diagnostic.next();
    i++;
  }
  const p = A.diagnostic.profile();
  same(p.rows.map((r) => r.level), ['secure', 'shaky', 'refresher', 'refresher', 'refresher']);
  same(p.needsRefreshers, ['C', 'D', 'E']);
  same(p.shaky, ['B']);
  A.diagnostic.reset();
  assert.strictEqual(A.diagnostic.status(), 'new');
  assert.strictEqual(A.diagnostic.profile(), null);
  assert.strictEqual(A.diagnostic.next(), null, 'nothing to show before it begins');
});
