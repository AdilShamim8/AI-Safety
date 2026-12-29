// Engine: the five paired-concept families (PEDAGOGY.md row 6). Every family's
// concepts must be declared by a committed lesson and carried by a committed
// bank; a mixed set alternates the family's two sides, takes the items the
// learner has seen least, respects n, and refuses an unknown family.
import { test } from 'node:test';
import assert from 'node:assert';
import { core, loadScript } from './harness.mjs';

const LESSON_DAYS = ['01', '02', '03', '04', '05', '06', '08', '09', '10', '11', '12', '13', '14', '16', '17', '18',
  '19', '20', '21', '22', '23', '25', '26', '27', '28', '29'];

function withData() {
  const { A, ctx } = core();
  for (const f of ['js/core/scheduler.js', 'js/core/mastery.js', 'js/core/grading.js', 'js/core/select.js',
    'js/core/activity.js', 'js/core/review.js']) loadScript(ctx, f);
  for (const d of LESSON_DAYS) {
    loadScript(ctx, `data/lessons/day-${d}.js`);
    loadScript(ctx, `data/banks/day-${d}.js`);
  }
  A.store.init();
  return A;
}

test('families: every concept of every family is declared by a lesson and carried by a bank', () => {
  const A = withData();
  const idx = A.activity.index();
  const declared = new Set();
  for (const d of LESSON_DAYS) for (const c of A.get(`lesson.day-${d}`).concepts) declared.add(c.id);
  assert.strictEqual(A.review.FAMILIES.length, 5, 'the five families of the pedagogy table');
  const ids = new Set();
  for (const f of A.review.FAMILIES) {
    assert.ok(!ids.has(f.id) && f.label && f.a.length && f.b.length, f.id);
    ids.add(f.id);
    for (const side of ['a', 'b']) {
      assert.ok(f[side].length, `${f.id}: side ${side} is empty`);
      for (const c of f[side]) {
        assert.ok(declared.has(c), `${f.id}: ${c} is declared by no lesson`);
        assert.ok((idx.byConcept[c] || []).length >= 3, `${f.id}: ${c} has fewer than three items`);
      }
    }
  }
});

test('families: a mixed set alternates the two sides, stays inside the family and respects n', () => {
  const A = withData();
  const idx = A.activity.index();
  for (const f of A.review.FAMILIES) {
    const inside = new Set([...f.a, ...f.b]);
    const q = A.review.familyQueue(idx, f.id, 8, {}, A.util.mulberry32(1));
    assert.ok(q.length > 0 && q.length <= 8, `${f.id}: ${q.length} items`);
    q.forEach((it, i) => {
      assert.ok(inside.has(it.concept), `${f.id}: ${it.id} is ${it.concept}`);
      const side = f.a.includes(it.concept) ? 'a' : 'b';
      assert.strictEqual(side, i % 2 === 0 ? 'a' : 'b', `${f.id}: position ${i} is side ${side}`);
    });
    assert.strictEqual(new Set(q.map((x) => x.id)).size, q.length, `${f.id}: an item appears twice`);
    assert.strictEqual(A.review.familyQueue(idx, f, 0, {}).length, 0, 'n = 0 gives nothing');
  }
});

test('families: the items the learner has seen least come first; an unknown family is refused', () => {
  const A = withData();
  const idx = A.activity.index();
  const f = A.review.family('threat-evaluation');
  const fresh = A.review.familyQueue(idx, f, 10, {}, A.util.mulberry32(2));
  const states = {};
  fresh.forEach((it) => { states[it.id] = { seen: 5 }; });
  const next = A.review.familyQueue(idx, f, 10, states, A.util.mulberry32(2));
  const overlap = next.filter((it) => states[it.id]).length;
  assert.ok(overlap < fresh.length, `the queue should move on to other items: ${overlap} of ${fresh.length} repeat`);
  // cross-realm deepEqual fails under the vm harness: compare by JSON
  assert.strictEqual(JSON.stringify(A.review.familyQueue(idx, 'no-such-family', 10, {})), '[]');
  assert.strictEqual(A.review.family('no-such-family'), null);
  assert.strictEqual(JSON.stringify(A.review.familyQueue(idx, null, 10, {})), '[]');
});
