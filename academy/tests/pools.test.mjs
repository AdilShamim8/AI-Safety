// Pools and forms: what practice may hand out, and what an attempt after the
// first draws. Before session 17's repair the Practice Arena and the family sets
// handed out a day's own assessment items with their answers, and five lessons
// listed an item of their assessment in their inline practice block.
import { test } from 'node:test';
import assert from 'node:assert';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ACADEMY, core, loadAll } from './harness.mjs';

const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);
const CORE = ['js/core/scheduler.js', 'js/core/mastery.js', 'js/core/grading.js', 'js/core/select.js', 'js/core/activity.js'];
const dirs = (d) => readdirSync(join(ACADEMY, d)).filter((f) => f.endsWith('.js')).map((f) => `${d}/${f}`);

function course() {
  const { A, ctx } = core();
  loadAll(ctx, CORE);
  loadAll(ctx, ['data/manifest.js', ...dirs('data/banks'), ...dirs('data/lessons'), ...dirs('data/checkpoints')]);
  loadAll(ctx, ['js/core/review.js']);
  A.store.init();
  return A;
}
const lessonDays = (A) => Object.keys(A.data).filter((k) => k.startsWith('lesson.')).map((k) => k.slice(7)).sort();
const assessOf = (A, day) => A.data[`lesson.${day}`].blocks.filter((b) => b.type === 'assess').flatMap((b) => b.items);
const practiceOf = (A, day) => A.data[`lesson.${day}`].blocks.filter((b) => b.type === 'practice').flatMap((b) => b.items);
const checkpointItems = (A) => Object.keys(A.data).filter((k) => k.startsWith('checkpoint.')).flatMap((k) => A.data[k].sections.flatMap((s) => s.items));
const diagnosticItems = (A) => A.data['bank.diagnostic'].items.map((i) => i.id);

test('an assessment owns its items until passed; a checkpoint and the diagnostic own theirs always', () => {
  const A = course(), { activity: ACT, store } = A;
  const held = ACT.heldOut();
  let n = 0;
  for (const day of lessonDays(A)) {
    for (const id of assessOf(A, day)) { assert.ok(held[id], `${day}: ${id} held out`); n += 1; }
  }
  assert.ok(n > 250, n);
  for (const id of checkpointItems(A)) assert.ok(held[id], `checkpoint item ${id}`);
  for (const id of diagnosticItems(A)) assert.ok(held[id], `diagnostic item ${id}`);
  store.update((s) => { s.days['day-05'] = { introducedAt: 1, assessment: { clean: 10, of: 10, passed: true, completedAt: 2 } }; });
  const after = ACT.heldOut();
  for (const id of assessOf(A, 'day-05')) assert.ok(!after[id], `passed: ${id} is ordinary retrieval`);
  for (const id of assessOf(A, 'day-06')) assert.ok(after[id], 'day-06 is still held');
  store.update((s) => { s.days['day-07'] = { checkpoint: { status: 'done' } }; });
  const taken = ACT.heldOut();
  for (const id of checkpointItems(A)) assert.ok(taken[id], `taken or not, a checkpoint keeps its items: ${id}`);
});

test('practice, family sets and the cumulative draw never return a held-out item', () => {
  const A = course(), { activity: ACT, select: X, review: RV, store } = A;
  const held = ACT.heldOut();
  const idx = ACT.index();
  let drawn = 0;
  for (const day of lessonDays(A)) {
    const targets = [...new Set(assessOf(A, day).map((id) => idx.items[id].concept))].map((c) => ({ concept: c, level: 'recall' }));
    if (!targets.length) continue; // a checkpoint day has no assessment of its own
    const q = X.practiceQueue(idx, targets, { states: store.get().items, perTarget: 500, anyLevel: true, exclude: held }).map((i) => i.id);
    assert.ok(q.length, day);
    for (const id of q) assert.ok(!held[id], `${day}: practice drew held-out ${id}`);
    drawn += q.length;
  }
  assert.ok(drawn > 1500, drawn);
  let fam = 0;
  for (const f of RV.FAMILIES) {
    const q = RV.familyQueue(idx, f.id, 500, store.get().items).map((i) => i.id); // the default exclude
    assert.ok(q.length, f.id);
    for (const id of q) assert.ok(!held[id], `${f.id} drew held-out ${id}`);
    fam += q.length;
  }
  assert.ok(fam > 150, fam);
  const alldays = daysSorted();
  const cum = X.cumulative(idx, alldays.slice(0, 12), { perDay: 50, states: store.get().items, exclude: held }).map((i) => i.id);
  for (const id of cum) assert.ok(!held[id], `cumulative drew held-out ${id}`);
  // with the rule dropped, the same draw hands out the first assessment it meets
  const day05 = [...new Set(assessOf(A, 'day-05').map((id) => idx.items[id].concept))].map((c) => ({ concept: c, level: 'recall' }));
  const naive = X.practiceQueue(idx, day05, { states: store.get().items, perTarget: 500, anyLevel: true }).map((i) => i.id);
  assert.ok(naive.some((id) => held[id]), 'without the exclude the overlap exists (the baseline defect)');
});
const daysSorted = () => Array.from({ length: 30 }, (_, i) => `day-${String(i + 1).padStart(2, '0')}`);

test('an attempt after the first draws a fresh form: another item of the same skill wherever the bank has one', () => {
  const A = course(), { activity: ACT, select: X } = A;
  const idx = ACT.index();
  let scored = 0, replaced = 0, stays = 0;
  for (const day of lessonDays(A)) {
    const form = assessOf(A, day).map((id) => idx.items[id]).filter(Boolean);
    if (!form.length) continue; // a checkpoint day has no assessment of its own
    const fresh = X.freshForm(idx, form, { states: {} });
    assert.strictEqual(fresh.length, form.length);
    same([...new Set(fresh.map((i) => i.id))], fresh.map((i) => i.id), `${day}: no item twice in a fresh form`);
    form.forEach((it, i) => {
      if (fresh[i].id === it.id) {
        // only an item with no scored sibling of its concept stays
        const sib = idx.byConcept[it.concept].filter((x) => x.type !== 'free' && !form.some((f) => f.id === x.id));
        assert.strictEqual(sib.length, 0, `${day}: ${it.id} stayed although ${sib.map((x) => x.id)} exist`);
        stays += 1;
        return;
      }
      assert.strictEqual(fresh[i].concept, it.concept, `${day}: ${it.id} → ${fresh[i].id} is the same skill`);
      assert.notStrictEqual(fresh[i].id, it.id);
      if (it.type !== 'free') assert.notStrictEqual(fresh[i].type, 'free', 'free text never replaces a scored item');
      assert.ok(!form.some((f) => f.id === fresh[i].id), `${day}: ${fresh[i].id} is in the first form`);
      if (it.type !== 'free') replaced += 1;
    });
    scored += form.filter((f) => f.type !== 'free').length;
    // the remediation and every answered item are excluded too
    const outside = idx.byConcept[form[0].concept].find((x) => !form.some((f) => f.id === x.id));
    if (!outside) continue;
    const ex = { [outside.id]: true };
    const fresh2 = X.freshForm(idx, form, { states: {}, exclude: ex });
    assert.strictEqual(fresh2.length, form.length);
    for (const it of fresh2) assert.ok(!ex[it.id], `${day}: an excluded item was drawn`);
  }
  assert.ok(scored > 250, scored);
  assert.ok(replaced / scored >= 0.8, `replaced ${replaced} of ${scored} scored items; ${stays} stay for want of a sibling`);
});

test('no lesson block practises an item of any assessment, checkpoint or the diagnostic', () => {
  const A = course();
  const forms = new Set();
  for (const day of lessonDays(A)) for (const id of assessOf(A, day)) forms.add(id);
  for (const id of [...checkpointItems(A), ...diagnosticItems(A)]) forms.add(id);
  let n = 0;
  for (const day of lessonDays(A)) {
    for (const b of A.data[`lesson.${day}`].blocks) {
      if (b.type === 'assess' || !b.items) continue;
      for (const id of b.items) { assert.ok(!forms.has(id), `${day}: ${b.type} block ${b.id} lists form item ${id}`); n += 1; }
    }
  }
  assert.ok(n > 200, n);
  // the two blocks repaired in session 17 (a retrieve block on Day 01, an interleave block on Day 17)
  const d01 = A.data['lesson.day-01'].blocks.find((b) => b.type === 'retrieve');
  assert.ok(!d01.items.includes('d01-fh-rec2'), 'Day 01 no longer retrieves an item of its own assessment');
});
