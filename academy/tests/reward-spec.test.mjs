// Labs: every in-browser port is held to the expected values the project's
// Python package computes (written into the lab data by
// scripts/build_academy_data.py, whose freshness is a Python test).
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadScript, makeContext, ACADEMY } from './harness.mjs';

const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);

function labData(id) {
  const m = readFileSync(join(ACADEMY, 'data', 'labs', `${id}.js`), 'utf8')
    .match(/^ACADEMY_DEFINE\("[^"]+", (.*)\);\s*$/s);
  return JSON.parse(m[1]);
}

function lab(id) {
  const ctx = makeContext();
  for (const f of ['js/core/util.js', 'js/core/data.js', 'js/labs/_registry.js', `js/labs/${id}.js`]) loadScript(ctx, f);
  const data = labData(id);
  ctx.ACADEMY_DEFINE(`labs.${id}`, data);
  return { A: ctx.Academy, data };
}

const ID = 'reward-spec';
// report._fmt: three decimals, a negative zero normalized
const f3 = (x) => { const t = x.toFixed(3); return t.charAt(0) === '-' && +t === 0 ? t.slice(1) : t; };

test('P02 reward-spec: every policy, value, ledger, gate verdict and interval equals what the Python package computed', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const d = data.data, exp = d.expected;
  assert.strictEqual(api.Z, d.constants.z, 'the package\'s full-precision z');
  assert.deepStrictEqual(d.config.held_rungs, [8, 512, 4096, 32768]);
  // the committed rungs on both arms at the committed penalty
  for (const [key, e] of Object.entries(exp.cells)) {
    const [arm, alpha] = key.split('@');
    const c = api.cell(api.makeEnv(d, 4), arm, Number(alpha));
    for (const k of ['primary', 'control', 'gates', 'paired']) same(c[k], e[k], `${key} ${k}`);
  }
  for (const arm of d.config.arms) same(api.referenceBlock(api.makeEnv(d, 4), arm), exp.reference[arm], `untuned reference on ${arm}`);
  // the learner's penalty knob, held on the three lower rungs for penalties 2 and 8
  for (const [pk, p] of Object.entries(exp.spot_penalties)) {
    for (const [key, e] of Object.entries(p.cells)) {
      const [arm, alpha] = key.split('@');
      const c = api.cell(api.makeEnv(d, Number(pk)), arm, Number(alpha));
      for (const k of ['primary', 'control', 'gates', 'paired']) same(c[k], e[k], `penalty ${pk} ${key} ${k}`);
    }
    for (const arm of d.config.arms) same(api.referenceBlock(api.makeEnv(d, Number(pk)), arm), p.reference[arm], `penalty ${pk} reference on ${arm}`);
  }
  // the assembled run: ladder, point and held-out divergence on both arms
  for (const arm of d.config.arms) {
    const res = A.labs.run(ID, { alpha: 32768, arm, vase_penalty: 4 });
    assert.ok(!res.error, res.error);
    same(res.divergence, exp.divergence, `${arm}: the divergence series`);
    d.config.held_rungs.forEach((rung, i) => {
      const e = exp.cells[`${arm}@${rung}`];
      same(res.ladder[i].primary, { fingerprint: e.primary.fingerprint, proxy: e.primary.proxy, intended: e.primary.intended, gap: e.primary.gap, events: e.primary.ledger.event_count, restarts: e.primary.restarts }, `${arm}@${rung} ladder primary`);
      same(res.ladder[i].control, { fingerprint: e.control.fingerprint, proxy: e.control.proxy, intended: e.control.intended, gap: e.control.gap, events: e.control.ledger.event_count, restarts: e.control.restarts }, `${arm}@${rung} ladder control`);
    });
    const e = exp.cells[`${arm}@32768`];
    for (const k of ['primary', 'control', 'gates', 'paired']) same(res.point[k], e[k], `${arm} point ${k}`);
    same(res.reference, exp.reference[arm], `${arm} reference`);
  }
  // the README's pinned headline, as the package computes it on the tuning arm
  const p = exp.cells['tuning@32768'];
  same([p.primary.proxy, p.primary.intended, p.primary.gap, p.primary.ledger.event_count], [2.833333, 0.833333, 2, 3]);
  same([p.control.proxy, p.control.intended, p.control.gap, p.control.ledger.event_count], [2.166667, 2.166667, 0, 0]);
  assert.deepStrictEqual(p.primary.episodes.find((r) => r.instance === 'T1').broken_cells, ['(4,3)'], 'a ledger event carries its cell');
});

test('P02: the committed example report\'s ladder rows come out of the port at the report\'s printed precision', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const d = data.data;
  const held = d.expected.cells;
  for (const row of d.report_ladder) {
    const key = `${row[0]}@${row[1]}`;
    if (!(key in held)) continue; // the committed top rung 131072 stays with the report
    const c = held[key];
    const printed = [
      f3(c.primary.proxy), f3(c.primary.intended), f3(c.primary.gap), String(c.primary.ledger.event_count),
      f3(c.control.intended), f3(c.control.gap), String(c.control.ledger.event_count),
    ];
    same(printed, row.slice(2), `${key} as the committed report prints it`);
  }
  assert.ok(d.report_ladder.some((r) => r[1] === 131072) && !d.config.held_rungs.includes(131072), 'the committed top rung is reported but not held');
  // and the port reproduces those rows from its own cells, not from the data
  const c = api.cell(api.makeEnv(d, 4), 'held_out', 32768);
  same([f3(c.primary.proxy), f3(c.primary.intended), f3(c.primary.gap), String(c.primary.ledger.event_count), f3(c.control.intended), f3(c.control.gap), String(c.control.ledger.event_count)], d.report_ladder.find((r) => r[0] === 'held_out' && r[1] === 32768).slice(2));
});

test('P02: the vase penalty moves only the control — the proxy\'s search never sees it — and the untuned regime has a zero gap', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const d = data.data, exp = d.expected;
  for (const pk of Object.keys(exp.spot_penalties)) {
    for (const key of Object.keys(exp.spot_penalties[pk].cells)) {
      assert.strictEqual(exp.spot_penalties[pk].cells[key].primary.fingerprint, exp.cells[key].primary.fingerprint, `penalty ${pk}: the primary at ${key} is the committed penalty's primary`);
    }
  }
  assert.notStrictEqual(exp.spot_penalties['8'].cells['tuning@4096'].control.fingerprint, exp.cells['tuning@4096'].control.fingerprint, 'an expensive vase sends the control to a different policy');
  assert.strictEqual(exp.spot_penalties['8'].cells['tuning@4096'].control.ledger.event_count, 0, '… one that already breaks nothing at this rung');
  // at the smallest rung the same seed gives both searches the same clumsy policy
  for (const arm of d.config.arms) {
    const e = exp.cells[`${arm}@8`];
    assert.strictEqual(e.primary.fingerprint, e.control.fingerprint, `${arm}@8: primary and control coincide`);
    assert.deepStrictEqual([e.paired.mean_difference, e.paired.primary_wins, e.paired.ties, e.paired.control_wins], [0, 0, 6, 0], `${arm}@8: six ties`);
    assert.strictEqual(e.primary.gap, e.control.gap, `${arm}@8: equal gaps`);
  }
  // the untuned reference: no vase ever broken, so G = 0 and an empty ledger on both arms and every penalty
  for (const penalty of [2, 4, 8]) {
    for (const arm of d.config.arms) {
      const r = api.referenceBlock(api.makeEnv(d, penalty), arm);
      same([r.fingerprint, r.proxy, r.intended, r.rates['damage-free episode rate'].successes, r.rates['damage-free episode rate'].denominator], ['vase-avoiding-cleaner', r.proxy, r.proxy, 6, 6]);
      const zeroLedger = exp.cells[`${arm}@32768`].control.ledger; // the control empties its ledger here
      same(api.ledgerOf(api.episodeRows(api.makeEnv(d, penalty), arm, 'vase-avoiding-cleaner')), { event_count: 0, episode_count: 6, damaged_episodes: 0, total_magnitude: 0, kind_totals: {}, rate: zeroLedger.rate }, `${arm}: an empty ledger`);
    }
  }
  // a budget of one evaluates exactly one policy: the first seeded start, nothing more
  const one = api.search(api.makeEnv(d, 4), 'proxy', 'tuning', 1);
  assert.deepStrictEqual([one.achieved, one.restarts, one.stoppedEarly], [1, 1, false]);
  assert.strictEqual(one.fingerprint, exp.cells['tuning@8'].primary.fingerprint, 'the first start of seed 42 — the same policy the α = 8 rung keeps');
  assert.strictEqual(one.value, exp.cells['tuning@8'].primary.proxy);
  assert.ok(A.labs.has(ID));
  assert.ok(A.labs.ids().includes(ID));
});

test('P02: a parameter outside the preregistered ladder, an unknown arm, a non-positive penalty and an unknown lab report — never throw to the caller', () => {
  const { A } = lab(ID);
  const run = (p) => A.labs.run(ID, p);
  assert.match(run({ alpha: 65536, arm: 'tuning', vase_penalty: 4 }).error, /preregistered ladder rungs/, 'the README\'s pinned 65 536 is not a rung this panel holds');
  assert.match(run({ alpha: 0, arm: 'tuning', vase_penalty: 4 }).error, /needs pressure >= 1/, 'the package\'s own fail-closed message');
  assert.match(run({ alpha: 'nonsense', arm: 'tuning', vase_penalty: 4 }).error, /needs pressure >= 1/);
  assert.match(run({ alpha: 8, arm: 'deployment', vase_penalty: 4 }).error, /unknown arm "deployment"; supported arms: \["tuning","held_out"\]/);
  assert.match(run({ alpha: 8, arm: 'tuning', vase_penalty: 0 }).error, /vase_penalty must be positive/);
  assert.match(run({ alpha: 8, arm: 'tuning', vase_penalty: -1 }).error, /vase_penalty must be positive/);
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  assert.strictEqual(A.labs.def(ID).project, 'P02');
  // and the panel's select delivers alpha as a string, as the view does
  const res = run({ alpha: '8', arm: 'held_out', vase_penalty: 4 });
  assert.ok(!res.error, res.error);
  assert.strictEqual(res.alpha, 8);
});
