// Engine: the spaced-repetition scheduler.
import { test } from 'node:test';
import assert from 'node:assert';
import { core, loadScript } from './harness.mjs';

// Loads the scheduler on top of the core modules in a fresh sandbox.

const DAY = 86400000;
const T0 = new Date(2026, 5, 1, 9).getTime(); // a fixed instant; never a path date
const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);

// Loads the scheduler on top of the core modules in a fresh sandbox.
function engine(storage) {
  const { A, ctx } = core(storage);
  loadScript(ctx, 'js/core/scheduler.js');
  return A;
}

test('the default ladder is the configurable 1/3/7/14/30 table and is validated', () => {
  const A = engine();
  same(A.scheduler.DEFAULT_INTERVALS, [1, 3, 7, 14, 30]);
  assert.strictEqual(A.scheduler.validateIntervals([2, 4, 8]), true);
  assert.strictEqual(A.scheduler.validateIntervals([5, 3]), false, 'must be non-decreasing');
  assert.strictEqual(A.scheduler.validateIntervals([]), false);
  assert.strictEqual(A.scheduler.validateIntervals('x'), false);
});

test('a clean first success is due in one day, then three, seven, fourteen, thirty, thirty', () => {
  const A = engine();
  const S = A.scheduler;
  let st = S.state0();
  const expected = [1, 3, 7, 14, 30, 30];
  let now = T0;
  let i0 = 0;
  expected.forEach((days) => {
    st = S.apply(st, 'correct', false, now);
    assert.strictEqual(st.due, now + days * DAY, `due after ${days} day(s)`);
    assert.strictEqual(st.streak, expected.indexOf(days, i0) + 1, 'streak counts clean successes');
    i0++;
    now = st.due; // the learner reviews exactly when due
  });
  assert.strictEqual(st.lapses, 0);
  assert.strictEqual(st.seen, 6);
  assert.strictEqual(st.first, T0, 'first contact is kept for delay reasoning');
});

test('an uncertain or hinted answer is scheduled earlier than a clean success would earn', () => {
  const A = engine();
  const S = A.scheduler;
  const clean = S.apply(S.apply(S.state0(), 'correct', false, T0), 'correct', false, T0 + DAY);
  assert.strictEqual(clean.step, 2);
  const unsure = S.apply(S.apply(S.state0(), 'correct', false, T0), 'uncertain', false, T0 + DAY);
  assert.strictEqual(unsure.step, 0, 'uncertain steps back one (1 → 0)');
  assert.strictEqual(unsure.due, T0 + DAY + 1 * DAY, 'and is reviewed after one day, not three');
  const hinted = S.apply(S.apply(S.state0(), 'correct', false, T0), 'correct', true, T0 + DAY);
  same([hinted.step, hinted.due], [0, T0 + DAY + DAY], 'a hinted success does not advance');
});

test('a wrong answer resets the ladder, counts a lapse, and comes back within the session', () => {
  const A = engine();
  const S = A.scheduler;
  let st = S.state0();
  for (let i = 0; i < 4; i++) st = S.apply(st, 'correct', false, T0 + i * DAY);
  assert.strictEqual(st.step, 4);
  const now = T0 + 4 * DAY + 1000;
  st = S.apply(st, 'wrong', false, now);
  assert.strictEqual(st.step, 0);
  assert.strictEqual(st.lapses, 1);
  assert.strictEqual(st.streak, 0);
  assert.strictEqual(st.due, now + S.RETRY_MS);
  assert.strictEqual(S.dueBy(st, now), false, 'not re-served instantly (the remediation loop uses a different item)');
  assert.strictEqual(S.dueBy(st, now + S.RETRY_MS), true, 'but back within the session');
  // recovering: the next clean answer climbs from the bottom again
  st = S.apply(st, 'correct', false, now + S.RETRY_MS);
  assert.strictEqual(st.step, 1);
  assert.strictEqual(st.lapses, 1, 'the lapse stays on record');
  assert.strictEqual(st.lapsed, false, 'the flag clears once answered correctly');
});

test('apply never mutates its input and tolerates a missing state', () => {
  const A = engine();
  const S = A.scheduler;
  const before = S.apply(S.state0(), 'correct', false, T0);
  const snapshot = JSON.stringify(before);
  S.apply(before, 'wrong', false, T0 + DAY);
  assert.strictEqual(JSON.stringify(before), snapshot);
  const fromNothing = S.apply(undefined, 'correct', false, T0);
  assert.strictEqual(fromNothing.step, 1);
});

test('the queue is ordered most-overdue first and interleaves concepts', () => {
  const A = engine();
  const S = A.scheduler;
  const e = (id, concept, daysOverdue) => ({
    id, concept, day: 'day-0' + (concept.length % 9),
    state: Object.assign(S.state0(), { seen: 1, due: T0 - daysOverdue * DAY }),
  });
  const entries = [e('a1', 'alpha', 5), e('a2', 'alpha', 4), e('b1', 'beta', 6), e('b2', 'beta', 1), e('c1', 'gamma', 2)];
  const q = S.queue(entries, T0).map((x) => x.id);
  // round-robin across concepts, each concept's most overdue item first
  same(q, ['b1', 'a1', 'c1', 'a2', 'b2'], 'most overdue per concept, concepts interleaved');
  same(S.queue(entries, T0, 2).map((x) => x.id), ['b1', 'a1']);
  const future = [{ id: 'f', concept: 'alpha', state: Object.assign(S.state0(), { seen: 1, due: T0 + DAY }) }];
  same(S.queue(future, T0), [], 'not yet due');
  const fresh = [{ id: 'n', concept: 'alpha', state: S.state0() }];
  same(S.queue(fresh, T0), [], 'a never-seen item is not in the review queue');
});

test('the summary counts due, never-seen and lapsed items', () => {
  const A = engine();
  const S = A.scheduler;
  const now = T0 + 40 * DAY;
  const states = {
    a: S.apply(S.state0(), 'correct', false, T0), // due after 1 day → overdue
    b: S.state0(),                               // never seen
    c: S.apply(S.state0(), 'wrong', false, now), // lapsed, due
    d: S.apply(S.apply(S.state0(), 'correct', false, now), 'correct', false, now), // due in 3 days
  };
  same(S.summary(states, now), { total: 4, due: 1, fresh: 1, lapsed: 1 }, 'the lapse is due in ten minutes, not yet');
});
