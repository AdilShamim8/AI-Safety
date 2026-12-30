// Engine: activity — answering one item end to end, self-assessment, the day's
// assessment gate, completion and remediation.
import { test } from 'node:test';
import assert from 'node:assert';
import { core, loadScript, makeContext } from './harness.mjs';

const T0 = new Date(2026, 2, 10, 9).getTime();
const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);

// A tiny two-day bank loaded through the registry the browser uses.
const ITEMS = [
  { id: 'd01-a-rec1', concept: 'alpha', level: 'recall', difficulty: 2, type: 'mc', day: 'day-01', prompt: 'p', feedback: 'f'.repeat(90), choices: [{ text: 'a', correct: true }, { text: 'b', correct: false }, { text: 'c', correct: false }] },
  { id: 'd01-a-rec2', concept: 'alpha', level: 'recall', difficulty: 2, type: 'mc', day: 'day-01', prompt: 'p', feedback: 'f'.repeat(90), choices: [{ text: 'a', correct: true }, { text: 'b', correct: false }, { text: 'c', correct: false }] },
  { id: 'd01-a-app1', concept: 'alpha', level: 'application', difficulty: 3, type: 'tf', day: 'day-01', prompt: 'p', feedback: 'f'.repeat(90), answer: true },
  { id: 'd01-b-rec1', concept: 'beta', level: 'recall', difficulty: 2, type: 'numeric', day: 'day-01', prompt: 'p', feedback: 'f'.repeat(90), answer: 0.5, tolerance: 0.01 },
  { id: 'd02-a-rec1', concept: 'alpha', level: 'recall', difficulty: 2, type: 'short', day: 'day-02', prompt: 'p', feedback: 'f'.repeat(90), accept: ['reward model', 'preference model'] },
  { id: 'd02-g-free', concept: 'gamma', level: 'recall', difficulty: 1, type: 'free', day: 'day-02', prompt: 'p', feedback: 'f'.repeat(90), model: 'm'.repeat(160), essentials: ['e1', 'e2'] },
];

function engine(storage) {
  const { A, ctx } = core(storage);
  for (const f of ['js/core/scheduler.js', 'js/core/mastery.js', 'js/core/grading.js', 'js/core/select.js', 'js/core/activity.js']) loadScript(ctx, f);
  ctx.ACADEMY_DEFINE('bank.day-01', { schema: 1, day: 'day-01', items: ITEMS.filter((i) => i.day === 'day-01') });
  ctx.ACADEMY_DEFINE('bank.day-02', { schema: 1, day: 'day-02', items: ITEMS.filter((i) => i.day === 'day-02') });
  A.store.init();
  return A;
}

test('a correct answer is graded, scheduled, logged, and introduces the day once', () => {
  const A = engine();
  const item = A.activity.item('d01-a-rec1');
  assert.ok(item, 'the index resolves items across loaded banks');
  const r = A.activity.answer('d01-a-rec1', item, 0, { source: 'lesson', now: T0, markIntroduces: 'day-01' });
  assert.strictEqual(r.outcome, 'correct');
  assert.strictEqual(r.state.due, T0 + 86400000, 'first clean success due in one day');
  const s = A.store.get();
  assert.strictEqual(s.log.length, 1);
  same([s.log[0].concept, s.log[0].level, s.log[0].correct, s.log[0].hinted, s.log[0].source], ['alpha', 'recall', true, false, 'lesson']);
  assert.strictEqual(s.log[0].day, 'day-01');
  assert.strictEqual(s.days['day-01'].introducedAt, T0);
  A.activity.answer('d01-a-rec2', A.activity.item('d01-a-rec2'), 0, { now: T0 + 1000, markIntroduces: 'day-01' });
  assert.strictEqual(A.store.get().days['day-01'].introducedAt, T0, 'introduction time is not overwritten');
});

test('a wrong answer resets the schedule, logs the miss and queues a DIFFERENT item on the same skill', () => {
  const A = engine();
  const r = A.activity.answer('d01-a-rec1', A.activity.item('d01-a-rec1'), 1, { now: T0 });
  assert.strictEqual(r.outcome, 'wrong');
  assert.strictEqual(r.state.lapses, 1);
  const s = A.store.get();
  assert.strictEqual(s.log[0].correct, false);
  assert.strictEqual(s.remediation.length, 1);
  same(s.remediation[0].assigned, ['d01-a-rec2'], 'the other alpha-recall item, never the failed one again');
  same([s.remediation[0].concept, s.remediation[0].level, s.remediation[0].failedItem], ['alpha', 'recall', 'd01-a-rec1']);
});

test('a hint or "not sure" is recorded and schedules earlier without counting as clean', () => {
  const A = engine();
  const hinted = A.activity.answer('d01-a-rec1', A.activity.item('d01-a-rec1'), 0, { now: T0, hinted: true });
  assert.strictEqual(hinted.outcome, 'correct');
  assert.strictEqual(hinted.state.step, 0, 'a hinted success does not advance');
  assert.strictEqual(A.store.get().log[0].hinted, true);
  const unsure = A.activity.answer('d01-a-app1', A.activity.item('d01-a-app1'), true, { now: T0, uncertain: true });
  assert.strictEqual(unsure.outcome, 'uncertain');
  assert.strictEqual(A.store.get().log[1].uncertain, true);
  const sc = A.activity.scoreSet([hinted, unsure]);
  // the shape since S17-U04: required items in the denominator (missing), free
  // text counted apart and never scored, duplicates never counted
  same(sc, { correct: 2, of: 2, clean: 0, missing: [], selfAssessed: 0, duplicates: 0 },
    'hints and doubts are never clean');
});

test('free text is self-assessed: no grade, no schedule change, a log entry marked self', () => {
  const A = engine();
  const r = A.activity.answer('d02-g-free', A.activity.item('d02-g-free'), 'my explanation', { now: T0 });
  assert.strictEqual(r.outcome, 'self');
  assert.strictEqual(A.store.get().items['d02-g-free'], undefined, 'the scheduler never sees a self-assessed item');
  const e = A.store.get().log[0];
  assert.strictEqual(e.correct, null);
  assert.strictEqual(e.source, 'explanation');
});

test('selfAssess stores an explanation or an artifact with the mode and time', () => {
  const A = engine();
  A.store.update((s) => { s.settings.mode = 'deep'; });
  A.activity.selfAssess('day-02:b7:0', 'explanation', { text: 'because', essentials: { e1: true }, concept: 'gamma' }, { now: T0 });
  A.activity.selfAssess('day-02', 'artifact', { title: 't', text: 'x', rubric: {} }, { now: T0 + 5 });
  const s = A.store.get();
  assert.strictEqual(s.explanations['day-02:b7:0'].mode, 'deep');
  assert.strictEqual(s.artifacts['day-02'].submittedAt, T0 + 5);
  assert.strictEqual(s.log.length, 1, 'only the explanation is a log entry');
});

test('the assessment gate: passed on the clean fraction; failed concepts are named; completion needs artifact + pass', () => {
  const A = engine();
  const results = [
    A.activity.answer('d01-a-rec1', A.activity.item('d01-a-rec1'), 0, { now: T0 }),
    A.activity.answer('d01-a-app1', A.activity.item('d01-a-app1'), false, { now: T0 + 1 }), // wrong
  ];
  const gate = A.activity.recordAssessment('day-01', results, 0.75);
  assert.strictEqual(gate.record.passed, false, '1 of 2 clean is below 0.75');
  same(gate.failedConcepts, ['alpha']);
  assert.strictEqual(A.activity.completeDay('day-01'), false, 'nothing passes without a passed assessment');
  // a second attempt with the same item answered correctly: 2 of 2 → passes
  const again = [
    A.activity.answer('d01-a-rec1', A.activity.item('d01-a-rec1'), 0, { now: T0 + 10 }),
    A.activity.answer('d01-a-app1', A.activity.item('d01-a-app1'), true, { now: T0 + 11 }),
  ];
  const gate2 = A.activity.recordAssessment('day-01', again, 0.75);
  assert.strictEqual(gate2.record.passed, true);
  assert.strictEqual(A.activity.completeDay('day-01'), false, 'still no artifact');
  A.activity.selfAssess('day-01', 'artifact', { title: 't', text: 'x', rubric: {} });
  assert.strictEqual(A.activity.completeDay('day-01'), true);
  assert.ok(A.store.get().days['day-01'].completedAt);
  assert.strictEqual(A.mastery.dayStatus(A.store.get(), 'day-01', []), 'complete');
});

test('remediationFor hands back different items for each failure, never repeating one', () => {
  const A = engine();
  const items = ['d01-a-rec1', 'd01-a-app1', 'd01-b-rec1'];
  const r = A.activity.remediationFor(items.map((id) => A.activity.item(id)));
  // alpha-recall → the other recall item; alpha-application → nothing at that level, so one rung down; beta-recall → no alternative
  same(r.map((x) => x.id), ['d01-a-rec2', 'd01-a-rec1']);
  const ids = r.map((x) => x.id);
  assert.strictEqual(new Set(ids).size, ids.length, 'no item assigned twice');
});
