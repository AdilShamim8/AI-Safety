// Engine: adaptive selection — coverage, frontier targeting, cumulative sampling,
// remediation with a different item, deterministic under a seed.
import { test } from 'node:test';
import assert from 'node:assert';
import { core, loadScript } from './harness.mjs';

const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);
function engine() { const { A, ctx } = core(); loadScript(ctx, 'js/core/mastery.js'); loadScript(ctx, 'js/core/select.js'); return A; }

// A synthetic bank: two days, three concepts, every item at a known level.
const mk = (id, concept, level, day) => ({ id, concept, level, day, difficulty: 2, type: 'mc' });
const items = [
  mk('d01-a-rec1', 'alpha', 'recall', 'day-01'), mk('d01-a-rec2', 'alpha', 'recall', 'day-01'),
  mk('d01-a-app1', 'alpha', 'application', 'day-01'), mk('d01-a-app2', 'alpha', 'application', 'day-01'),
  mk('d01-a-recog1', 'alpha', 'recognition', 'day-01'),
  mk('d01-b-rec1', 'beta', 'recall', 'day-01'), mk('d01-b-rec2', 'beta', 'recall', 'day-01'),
  mk('d01-b-ana1', 'beta', 'analysis', 'day-01'), mk('d01-b-tra1', 'beta', 'transfer', 'day-01'),
  mk('d02-a-rec1', 'alpha', 'recall', 'day-02'), mk('d02-a-tra1', 'alpha', 'transfer', 'day-02'),
  mk('d02-g-rec1', 'gamma', 'recall', 'day-02'), mk('d02-g-rec2', 'gamma', 'recall', 'day-02'),
  mk('d02-g-rec3', 'gamma', 'recall', 'day-02'), mk('d02-g-app1', 'gamma', 'application', 'day-02'),
];
const banks = () => ({ 'day-01': { items: items.filter((i) => i.day === 'day-01') }, 'day-02': { items: items.filter((i) => i.day === 'day-02') } });
const ids = (xs) => xs.map((x) => x.id).sort();

test('the index groups by concept and day and refuses duplicate ids', () => {
  const { select: X } = engine();
  const idx = X.index(banks());
  assert.strictEqual(Object.keys(idx.items).length, items.length);
  same(ids(idx.byConcept.alpha), ['d01-a-app1', 'd01-a-app2', 'd01-a-rec1', 'd01-a-rec2', 'd01-a-recog1', 'd02-a-rec1', 'd02-a-tra1']);
  same(ids(idx.byDay['day-02']), ids(items.filter((i) => i.day === 'day-02')));
  assert.throws(() => X.index({ 'day-01': { items: [items[0], items[0]] } }), /duplicate item id/);
});

test('the frontier level is the lowest rung not yet established', () => {
  const { select: X, mastery: M } = engine();
  assert.strictEqual(X.frontierLevel(M.concept([])), 'recognition');
  const T0 = new Date(2026, 0, 5, 9).getTime(), DAY = 86400000;
  const rec = M.concept([{ at: T0, level: 'recognition', correct: true }, { at: T0 + DAY, level: 'recognition', correct: true }]);
  assert.strictEqual(X.frontierLevel(rec), 'recall');
  assert.strictEqual(X.frontierLevel(M.concept([], { capstone: { selfAssessedTop: true } })), 'recognition', 'the capstone flag does not move the frontier');
});

test('a lesson set covers every concept at least once, mixes levels, and is deterministic under a seed', () => {
  const { select: X, util: U } = engine();
  const idx = X.index(banks());
  const a = X.lessonSet(idx, 'day-01', { n: 6, rng: U.mulberry32(11) });
  const b = X.lessonSet(idx, 'day-01', { n: 6, rng: U.mulberry32(11) });
  same(ids(a), ids(b), 'same seed, same set');
  assert.strictEqual(a.length, 6);
  const concepts = new Set(a.map((x) => x.concept));
  same([...concepts].sort(), ['alpha', 'beta'], 'every declared concept covered');
  const levels = a.map((x) => x.level);
  assert.ok(levels.includes('recall') && levels.includes('application'), `levels mixed: ${levels}`);
  const excluded = X.lessonSet(idx, 'day-01', { n: 6, exclude: { 'd01-a-rec1': true, 'd01-a-rec2': true, 'd01-a-app1': true }, rng: U.mulberry32(1) });
  assert.ok(!ids(excluded).includes('d01-a-rec1') && !ids(excluded).includes('d01-a-app1'), 'excluded items never appear');
});

test('cumulative sampling prefers lapsed, then due, then least-recently-seen, spread across concepts', () => {
  const { select: X, util: U } = engine();
  const idx = X.index(banks());
  const states = { 'd01-b-rec1': { seen: 3, lapses: 1, due: 0 }, 'd01-a-app1': { seen: 1, lapses: 0, due: 0 }, 'd01-a-rec1': { seen: 5 } };
  const picked = X.cumulative(idx, ['day-01'], { states, perDay: 2, rng: U.mulberry32(3) });
  same(ids(picked), ['d01-a-app1', 'd01-b-rec1'], 'the lapsed item and the due item, different concepts');
  const seenStates = { 'd01-a-rec1': { seen: 9 }, 'd01-b-rec1': { seen: 4 } };
  const fresh = X.cumulative(idx, ['day-01'], { states: seenStates, perDay: 2, rng: U.mulberry32(3) });
  const unseenOk = fresh.every((x) => !seenStates[x.id]);
  assert.ok(unseenOk, 'unseen items come before seen ones');
  same(fresh.map((x) => x.concept).sort(), ['alpha', 'beta'], 'spread across concepts');
});

test('the assessment targets each concept\'s frontier level and adds cumulative items', () => {
  const { select: X, util: U, mastery: M } = engine();
  const idx = X.index(banks());
  const T0 = new Date(2026, 0, 5, 9).getTime(), DAY = 86400000;
  // alpha: recognition established twice → frontier recall; beta: nothing → frontier recognition (falls back to its first available)
  const log = [
    { concept: 'alpha', level: 'recognition', correct: true, at: T0, hinted: false },
    { concept: 'alpha', level: 'recognition', correct: true, at: T0 + DAY, hinted: false },
  ];
  const r = X.assessment(idx, 'day-01', { n: 8, cumulative: true, earlierDays: [], logByConcept: M.byConcept(log), rng: U.mulberry32(7) });
  assert.strictEqual(r.core.length, 8);
  const alphaFirst = r.core.filter((x) => x.concept === 'alpha');
  assert.ok(alphaFirst.some((x) => x.level === 'recall'), 'alpha is served at its frontier (recall)');
  assert.ok(r.core.some((x) => x.concept === 'beta'), 'beta covered');
  const withCum = X.assessment(idx, 'day-02', { n: 8, cumulative: true, earlierDays: ['day-01'], minCumulative: 3, rng: U.mulberry32(7) });
  assert.strictEqual(withCum.cumulative.length, 3, 'the cumulative quota is met even with a single earlier day');
  assert.ok(withCum.cumulative.every((x) => x.day === 'day-01'));
  assert.strictEqual(withCum.core.length + withCum.cumulative.length, 8);
});

test('remediation hands back a DIFFERENT item on the same skill, same level first, then easier', () => {
  const { select: X } = engine();
  const idx = X.index(banks());
  const failed = idx.items['d01-b-rec1'];
  const r1 = X.remediation(idx, failed, {});
  assert.notStrictEqual(r1.id, failed.id);
  assert.strictEqual(r1.concept, 'beta');
  assert.strictEqual(r1.level, 'recall', 'same level exists → same level');
  const harder = idx.items['d01-a-app2'];
  const r2 = X.remediation(idx, harder, { exclude: { 'd01-a-app1': true } });
  assert.ok(r2.level === 'recall', `no other application item → one rung down (${r2.level})`);
  const only = X.remediation(idx, idx.items['d01-b-tra1'], {});
  assert.notStrictEqual(only.id, 'd01-b-tra1', 'never the failed item');
  assert.strictEqual(only.concept, 'beta');
  assert.strictEqual(X.remediation(idx, { id: 'zz', concept: 'nope', level: 'recall' }, {}), null, 'unknown concept → null');
});

test('the practice queue serves the least practised items for each target; difficulty steers with the streak', () => {
  const { select: X, util: U } = engine();
  const idx = X.index(banks());
  const states = { 'd02-g-rec1': { seen: 4 }, 'd02-g-rec2': { seen: 1 } };
  const q = X.practiceQueue(idx, [{ concept: 'gamma', level: 'recall' }], { states, perTarget: 2, rng: U.mulberry32(1) });
  same(ids(q), ['d02-g-rec2', 'd02-g-rec3'], 'the unseen and the once-seen come before the four-times-seen');
  const item = { difficulty: 3 };
  assert.strictEqual(X.nextDifficulty(item, { streak: 2 }), 4, 'two clean in a row → harder');
  assert.strictEqual(X.nextDifficulty(item, { streak: 1 }), 3);
  assert.strictEqual(X.nextDifficulty(item, { lapses: 1, lapsed: true }), 2, 'a lapse → easier');
  assert.strictEqual(X.nextDifficulty({ difficulty: 5 }, { streak: 4 }), 5, 'capped at 5');
});

test('a checkpoint resolves its authored sections and samples the cumulative items', () => {
  const { select: X, util: U } = engine();
  const idx = X.index(banks());
  const cp = { sections: [{ id: 'retrieval', title: 'Unassisted retrieval', items: ['d02-g-rec1', 'd02-a-rec1'] }], cumulative: { fromDays: ['day-01'], perDay: 2 } };
  const r = X.checkpoint(idx, cp, { rng: U.mulberry32(9) });
  same(r.sections[0].items.map((x) => x.id), ['d02-g-rec1', 'd02-a-rec1'], 'authored order kept');
  assert.strictEqual(r.cumulative.length, 2);
  assert.ok(r.cumulative.every((x) => x.day === 'day-01'));
});
