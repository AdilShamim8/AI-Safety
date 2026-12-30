// The ladder over the rungs a concept's bank can evidence. Before session 17's
// repair a rung with no objective item blocked everything above it, so the 70
// concepts without a recognition item could never be established at any rung,
// whatever the learner did.
import { test } from 'node:test';
import assert from 'node:assert';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ACADEMY, core, loadAll, loadScript } from './harness.mjs';

const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);
const DAY = 86400000;
const T0 = new Date(2026, 0, 5, 9).getTime();
const hit = (level, at, ok = true) => ({ at, level, correct: ok, hinted: false });
const FIVE = ['recognition', 'recall', 'application', 'analysis', 'transfer'];

function course() {
  const { A, ctx } = core();
  loadAll(ctx, ['js/core/scheduler.js', 'js/core/mastery.js', 'js/core/grading.js', 'js/core/select.js', 'js/core/activity.js', 'js/core/review.js']);
  const dirs = (d) => readdirSync(join(ACADEMY, d)).filter((f) => f.endsWith('.js')).map((f) => `${d}/${f}`);
  loadAll(ctx, ['data/manifest.js', ...dirs('data/banks'), ...dirs('data/lessons'), ...dirs('data/checkpoints')]);
  A.store.init();
  return A;
}
const rungsAll = { recognition: 1, recall: 1, application: 1, analysis: 1, transfer: 1 };

test('a rung the bank cannot evidence never blocks the ladder above it', () => {
  const { mastery: M } = course();
  const noRecognition = { recognition: 0, recall: 4, application: 3, analysis: 3, transfer: 1 };
  const attempts = [hit('recall', T0), hit('recall', T0 + DAY)];
  const before = M.concept(attempts); // no rungs given: the old ladder
  assert.strictEqual(before.top, 'none');
  assert.strictEqual(before.estimate, 0, 'recognition was never met, so nothing counted');
  const after = M.concept(attempts, { rungs: noRecognition });
  assert.strictEqual(after.top, 'recall', 'recall establishes over the unmeasured rung');
  same(after.unmeasured, ['recognition']);
  assert.strictEqual(after.perLevel.recognition.unmeasured, true);
  assert.strictEqual(after.established.recognition, false, 'an unmeasured rung is never established');
  assert.strictEqual(after.measured, 4);
  assert.ok(after.estimate > 0.2 && after.estimate < 0.25, `the share over the four measured rungs: ${after.estimate}`);
  // a measured rung that is still missing keeps blocking, as before
  const blocked = M.concept([hit('application', T0), hit('application', T0 + DAY), hit('application', T0 + 2 * DAY)], { rungs: noRecognition });
  assert.strictEqual(blocked.top, 'none', 'application waits for recall, which the bank can measure');
  // free text at a rung does not measure it
  const items = [{ id: 'x', concept: 'c', type: 'free', level: 'recognition' }, { id: 'y', concept: 'c', type: 'mc', level: 'recall' }];
  same(M.rungs({ byConcept: { c: items } }, 'c'), { recognition: 0, recall: 1, application: 0, analysis: 0, transfer: 0, research: 0 });
});

test('a concept with every rung measured keeps the ladder number for number', () => {
  const { mastery: M } = course();
  const full = [
    hit('recognition', T0), hit('recognition', T0 + 1000),
    hit('recall', T0 + DAY), hit('recall', T0 + DAY + 1000),
    hit('application', T0 + 2 * DAY), hit('application', T0 + 9 * DAY),
    hit('analysis', T0 + 3 * DAY), hit('analysis', T0 + 10 * DAY),
    hit('transfer', T0 + 4 * DAY), hit('transfer', T0 + 11 * DAY),
  ];
  const plain = M.concept(full);
  const given = M.concept(full, { rungs: rungsAll });
  assert.strictEqual(given.top, 'transfer');
  assert.strictEqual(given.estimate, plain.estimate, '0.95: the same ladder when every rung is measured');
  same(given.unmeasured, []);
  assert.strictEqual(given.measured, 5);
  // the same evidence on a bank without recognition and transfer items: every
  // measured rung established reads 0.95 again, the share over what is measured
  const four = { recognition: 0, recall: 3, application: 2, analysis: 2, transfer: 0 };
  const r = M.concept(full, { rungs: four });
  assert.strictEqual(r.top, 'analysis', 'the ceiling of a four-rung bank');
  assert.strictEqual(r.estimate, 0.95);
  same(r.unmeasured, ['recognition', 'transfer']);
});

test('the frontier steps over an unmeasured rung', () => {
  const { mastery: M, select: X } = course();
  const s = M.concept([hit('recognition', T0), hit('recognition', T0 + 1000)], { rungs: { recognition: 1, recall: 0, application: 2, analysis: 0, transfer: 0 } });
  assert.strictEqual(X.frontierLevel(s), 'application', 'recall has no item: the next rung to work is application');
  const old = M.concept([hit('recognition', T0), hit('recognition', T0 + 1000)]);
  assert.strictEqual(X.frontierLevel(old), 'recall');
});

test('over the course: the measured rungs, and every concept reachable to its ceiling', () => {
  const { mastery: M, activity: ACT, review: RV } = course();
  const idx = ACT.index();
  const concepts = Object.keys(idx.byConcept).filter((c) => idx.byConcept[c].some((it) => /^d\d\d-/.test(it.id)));
  const missing = { recognition: 0, recall: 0, application: 0, analysis: 0, transfer: 0 };
  let allFive = 0, partial = 0, declared = 0;
  concepts.forEach((c) => {
    const r = M.rungs(idx, c);
    let any = false;
    FIVE.forEach((L) => { if (r[L] === 0) { missing[L] += 1; any = true; } });
    if (any) partial += 1; else allFive += 1;
  });
  declared = concepts.length;
  assert.strictEqual(declared, 150, `declared concepts: ${declared}`);
  same(missing, { recognition: 70, recall: 2, application: 3, analysis: 0, transfer: 100 }, 'the reachability report, measured again in JS');
  assert.strictEqual(allFive, 27);
  assert.strictEqual(partial, 123);
  // two clean attempts at every measured rung, in separate sessions and with
  // the delay: the concept establishes exactly up to its ceiling
  const log = [];
  concepts.forEach((c, i) => {
    const r = M.rungs(idx, c);
    FIVE.forEach((L, j) => {
      if (!r[L]) return;
      log.push({ itemId: `x-${i}-${L}-1`, concept: c, level: L, correct: true, hinted: false, at: T0 + (j * 5 + i % 3) * DAY });
      log.push({ itemId: `x-${i}-${L}-2`, concept: c, level: L, correct: true, hinted: false, at: T0 + (j * 5 + i % 3 + 1) * DAY });
    });
  });
  const rungsFor = (c) => M.rungs(idx, c);
  const summ = M.summary(log, { rungsFor });
  let stuck = 0;
  summ.concepts.forEach((c) => {
    const r = rungsFor(c.concept);
    const ceiling = FIVE.filter((L) => r[L] > 0).pop();
    if (c.top !== ceiling) stuck += 1;
    same(c.unmeasured, FIVE.filter((L) => r[L] === 0), c.concept);
  });
  assert.strictEqual(stuck, 0, 'every concept establishes up to the rungs its bank can evidence');
  // and the Practice Arena's weakest list is not those 70 concepts for ever
  const weak = RV.weakestTargets(log, 5).map((t) => t.concept);
  assert.ok(weak.length <= 5);
  weak.forEach((c) => { const s = M.concept(log.filter((a) => a.concept === c), { rungs: rungsFor(c) }); assert.ok(s.estimate >= 0.9, `${c}: ${s.estimate}`); });
});
