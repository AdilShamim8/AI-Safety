// Items: stable option ids, per-attempt shuffles and grading by id over the
// committed banks. Before the repair the widget showed the authored order, in
// which 66% of the single-choice keys sat in the first slot; the banks were
// rotated into a spread (scripts/rebalance_keys.py) and the widget now shuffles
// on every attempt, grading by id.
import { test } from 'node:test';
import assert from 'node:assert';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ACADEMY, core, loadAll } from './harness.mjs';

function engine() {
  const { A, ctx } = core();
  const files = readdirSync(join(ACADEMY, 'data', 'banks')).filter((f) => f.endsWith('.js')).sort();
  loadAll(ctx, ['js/core/grading.js', ...files.map((f) => 'data/banks/' + f)]);
  const banks = files.map((f) => A.get('bank.' + f.replace(/\.js$/, '')));
  const items = banks.flatMap((b) => b.items);
  return { A, G: A.grading, banks, items };
}

test('items: every option has an id that is unique in its item and survives a reordering', () => {
  const { G, items } = engine();
  let seen = 0;
  for (const item of items) {
    if (item.type !== 'mc' && item.type !== 'code' && item.type !== 'multi') continue;
    const ids = item.choices.map((_c, i) => G.cidOf(item, i));
    assert.strictEqual(new Set(ids).size, ids.length, item.id);
    const copy = { ...item, choices: item.choices.slice().reverse().map((c) => ({ ...c })) };
    assert.deepStrictEqual(copy.choices.map((_c, i) => G.cidOf(copy, i)), ids.slice().reverse(), item.id);
    seen += 1;
  }
  assert.ok(seen > 1000, seen);
});

test('items: the shuffle is a bijection, the same attempt lays out the same way, and the next attempt lays out another', () => {
  const { G, items } = engine();
  let shuffled = 0, moved = 0;
  for (const item of items) {
    if (item.type !== 'mc' && item.type !== 'code') continue;
    const n = item.choices.length;
    const first = G.order(item, 1);
    assert.deepStrictEqual([...first].sort(), [...Array(n).keys()], item.id);
    assert.deepStrictEqual(G.order(item, 1), first, item.id + ': the same attempt is deterministic');
    if (G.positional(item)) {
      // compare as text: the order comes from the vm realm
      assert.strictEqual(first.join(), [...Array(n).keys()].join(), item.id + ': a positional item keeps its authored order');
      assert.strictEqual(G.order(item, 3).join(), first.join(), item.id);
      continue;
    }
    shuffled += 1;
    if (n >= 3 && G.order(item, 2).join() !== first.join()) moved += 1;
  }
  // 24 orderings exist for four options: consecutive attempts rarely coincide
  assert.ok(moved / shuffled > 0.95, `${moved} of ${shuffled} non-positional items move between attempts`);
});

test('items: the committed banks hold their key spread — 66% sat first before the repair', () => {
  const { G, banks } = engine();
  let first = 0, choice = 0;
  for (const bank of banks) {
    let bf = 0, bc = 0;
    for (const item of bank.items) {
      if (item.type !== 'mc' && item.type !== 'code') continue;
      const key = item.choices.findIndex((c) => c.correct);
      bc += 1; bf += key === 0 ? 1 : 0;
    }
    if (bc >= 8) assert.ok(bf / bc <= 0.45, `${bank.day}: ${bf}/${bc} keys first`);
    first += bf; choice += bc;
  }
  assert.ok(choice >= 1000, choice);
  assert.ok(first / choice < 0.35, `${first}/${choice} = ${((first / choice) * 100).toFixed(1)}% first`);
});

test('items: grading reads an option id, and an export written before the repair still grades', () => {
  const { items, G } = engine();
  const item = items.find((i) => i.id === 'd04-an-rec2' && i.type === 'mc') || items.find((i) => i.type === 'mc');
  const key = item.choices.findIndex((c) => c.correct);
  const wrong = (key + 1) % item.choices.length;
  assert.strictEqual(G.grade(item, G.cidOf(item, key)).correct, true);
  assert.strictEqual(G.grade(item, G.cidOf(item, wrong)).correct, false);
  assert.strictEqual(G.grade(item, 'no-such-option').correct, false);
  assert.strictEqual(G.grade(item, key).correct, true, 'a legacy position');
  const graded = G.grade(item, G.cidOf(item, key));
  assert.strictEqual(graded.expected, key);
  assert.strictEqual(graded.expectedId, G.cidOf(item, key));
  assert.strictEqual(graded.chosen, G.cidOf(item, key));
  const multi = items.find((i) => i.type === 'multi');
  const keys = multi.choices.map((c, i) => (c.correct ? G.cidOf(multi, i) : null)).filter((x) => x !== null);
  assert.strictEqual(G.grade(multi, keys).correct, true);
  assert.strictEqual(G.grade(multi, keys.slice(1)).correct, false, 'one key short');
  const keyIdx = multi.choices.map((c, i) => (c.correct ? i : -1)).filter((i) => i >= 0);
  assert.strictEqual(G.grade(multi, keyIdx).correct, true, 'legacy positions of the keys');
  const wrongIdx = multi.choices.map((c, i) => (!c.correct ? i : -1)).filter((i) => i >= 0);
  assert.strictEqual(G.grade(multi, [...keyIdx.slice(1), wrongIdx[0]]).correct, false, 'a wrong option among them');
});
