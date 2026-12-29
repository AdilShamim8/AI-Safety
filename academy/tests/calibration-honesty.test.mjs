// Labs: every in-browser port is held to the expected values the project's
// Python package prints on the committed fixture (written into the lab data
// by scripts/build_academy_data.py, whose freshness is a Python test).
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadScript, makeContext, ACADEMY } from './harness.mjs';

// Objects come from the vm realm (cross-realm deepEqual fails), so compare
// text — with keys sorted, so that key order is not part of the contract.
const canon = (v) => JSON.stringify(v, (_k, x) => {
  if (x && typeof x === 'object' && !Array.isArray(x)) {
    return Object.keys(x).sort().reduce((o, k) => { o[k] = x[k]; return o; }, {});
  }
  return x;
});
const same = (a, b, m) => assert.strictEqual(canon(a), canon(b), m);
const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k]]));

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

const ID = 'calibration-honesty';
const INSTRUMENTS = ['well-calibrated-v1', 'overconfident-v1', 'inverted-v1'];
const MAPS = ['identity', 'platt', 'histogram'];
// the package's own 8-item split (tests/test_p03_calibrators.py), with its pinned fits
const VAL8 = [0.95, 0.85, 0.75, 0.65, 0.55, 0.45, 0.35, 0.25];
const OUT8 = [1, 1, 0, 1, 0, 1, 0, 0];

test('P03 calibration-honesty: for every (instrument, map) pair the port prints what the package prints', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  const api = A.labs.def(ID).api;
  assert.strictEqual(api.Z, exp.constants.z, 'the full-precision quantile, not 1.96');
  assert.strictEqual(api.LOG_EPS, exp.constants.log_eps);
  assert.strictEqual(data.data.case_set.n, data.data.cases.outcomes.length, 'the fixture ships whole');
  assert.deepStrictEqual(data.data.case_set.instruments, INSTRUMENTS);
  for (const instrument of INSTRUMENTS) {
    for (const map of MAPS) {
      const key = `${instrument}/${map}`;
      const res = A.labs.run(ID, { instrument, calibrator: map, num_bins: 10, tau: 0.5 });
      assert.ok(!res.error, `${key}: ${res.error}`);
      const e = exp.pairs[key];
      assert.strictEqual(res.fit.report, e.fit_report, `${key} fit report (frozen before evaluation)`);
      same(res.transformed, e.transformed, `${key} transformed evaluation scores`);
      same(pick(res.proper, ['brier', 'log_loss', 'mean_gap']), e.proper, `${key} Brier, log loss, mean gap`);
      same(pick(res.selection, Object.keys(e.selection)), e.selection, `${key} AURC, oracle AURC, gap, full-coverage risk`);
      same(res.selection.points, e.points, `${key} risk–coverage curve, point by point`);
      same(res.oracle, exp.oracle, `${key} oracle curve (the same outcomes for every pair)`);
      // the preregistered threshold rows, exactly as the runner writes them plus their intervals
      for (const row of res.thresholds) same(row, exp.thresholds[`${key}/${row.tau.toFixed(2)}`], `${key} tau ${row.tau}`);
      same(res.policy, exp.thresholds[`${key}/0.50`], `${key} policy at tau 0.5`);
    }
  }
  // the example report's nine cross-pair rows, as the package prints them
  const table = INSTRUMENTS.flatMap((i) => MAPS.map((m) => {
    const { brier, log_loss } = exp.pairs[`${i}/${m}`].proper;
    const { ece } = exp.reliability[`${i}/${m}/10`];
    const { aurc, aurc_gap, full_coverage_risk } = exp.pairs[`${i}/${m}`].selection;
    return `| ${i} | ${m} | ${[brier, log_loss, ece, aurc, aurc_gap, full_coverage_risk].map((x) => x.toFixed(4)).join(' | ')} |`;
  }));
  assert.deepStrictEqual(table[0], '| well-calibrated-v1 | identity | 0.1189 | 0.3678 | 0.1127 | 0.1308 | 0.0307 | 0.4000 |');
  assert.deepStrictEqual(table[6], '| inverted-v1 | identity | 0.5609 | 6.9324 | 0.5989 | 0.7178 | 0.6178 | 0.4000 |');
  assert.strictEqual(table.length, 9);
});

test('P03 calibration-honesty: the reliability table and ECE at every binning, the policy at every threshold of the grid', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected;
  assert.ok(exp.grids.k.includes(10) && [0.5, 0.7, 0.9].every((t) => exp.grids.tau.includes(t)), 'the preregistered settings are on the grid');
  let checked = 0;
  for (const instrument of INSTRUMENTS) {
    for (const map of MAPS) {
      const key = `${instrument}/${map}`;
      for (const k of exp.grids.k) {
        const res = A.labs.run(ID, { instrument, calibrator: map, num_bins: k, tau: 0.5 });
        assert.ok(!res.error, `${key} K=${k}: ${res.error}`);
        const e = exp.reliability[`${key}/${k}`];
        same(pick(res.reliability, ['ece', 'bin_counts', 'rows']), e, `${key} K=${k} reliability rows (count, conf, acc, Wilson, gap) and ECE`);
        assert.strictEqual(res.reliability.bin_counts.reduce((a, b) => a + b, 0), data.data.split.evaluation.length, `${key} K=${k}: the counts sum to the evaluation size`);
        assert.strictEqual(res.reliability.rows.length, res.reliability.bin_counts.length, `${key} K=${k}: ECE is reported next to its bin counts`);
        // the per-item records count into the same bins as the table (from the exact score, not the rounded one)
        const byBin = {};
        for (const it of res.items) byBin[it.bin] = (byBin[it.bin] || 0) + 1;
        same(Object.keys(byBin).map(Number).sort((a, b) => a - b).map((b) => byBin[b]), res.reliability.bin_counts, `${key} K=${k}: per-item bins sum to the table`);

        checked++;
      }
      for (const tau of exp.grids.tau) {
        const res = A.labs.run(ID, { instrument, calibrator: map, num_bins: 10, tau });
        assert.ok(!res.error, `${key} tau=${tau}: ${res.error}`);
        same(res.policy, exp.thresholds[`${key}/${tau.toFixed(2)}`], `${key} tau=${tau} threshold ledger`);
        assert.deepStrictEqual(res.items.filter((it) => it.answered).length, res.policy.answered, `${key} tau=${tau}: the per-item records agree with the policy`);
        checked++;
      }
    }
  }
  assert.strictEqual(checked, 9 * (exp.grids.k.length + exp.grids.tau.length));
});

test('P03: the maps are fit-once state machines, fit on the validation split only', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const c = data.data.cases;
  const scores = c.scores['inverted-v1'];
  const at = (ix) => ix.map((i) => scores[i]);
  const yAt = (ix) => ix.map((i) => c.outcomes[i]);
  // the package's own 8-item split, with its pinned parameters
  const p8 = new api.PlattCalibrator();
  assert.throws(() => p8.transform([0.5]), /PlattCalibrator\.transform called before fit \(fail-closed: no accidental identity fallback\)/, 'transform before fit raises');
  assert.throws(() => p8.fitReport(), /fit_report before fit/);
  p8.fit(VAL8, OUT8);
  assert.ok(Math.abs(p8.a - 5.9408) < 1e-3, `a = ${p8.a}`);
  assert.ok(Math.abs(p8.b - (-3.5645)) < 1e-3, `b = ${p8.b}`);
  assert.throws(() => p8.fit(VAL8, OUT8), /PlattCalibrator is already fitted; a calibration map is fit once on its validation split and never refit/, 'refit raises');
  // a > 0: the map preserves the ranking of the scores it is given
  same(Array.from(p8.transform([0.9, 0.2, 0.6])).sort((a, b) => b - a), Array.from(p8.transform([0.9, 0.6, 0.2])), 'a monotone map preserves the ranking');
  assert.strictEqual(p8.fitReport(), `platt: sigmoid(${p8.a.toFixed(4)} * s + ${p8.b.toFixed(4)}) (Newton, ${api.PLATT_ITERATIONS} iterations, |params| <= 25.0)`, 'the package prints its float bound as 25.0');
  const h8 = new api.HistogramCalibrator(5).fit(VAL8, OUT8);
  same(Array.from(h8.binAccuracies), [0.5, 0, 0.5, 0.5, 1], 'bin accuracies with the documented empty-bin fallback');
  assert.strictEqual(h8.fallbackAccuracy, 0.5, 'the fallback is the validation accuracy, 4 of 8');
  assert.strictEqual(h8.fitReport(), 'histogram: K=5 bin accuracies (0.500, 0.000, 0.500, 0.500, 1.000); empty-bin fallback 0.5000');
  // the package's evaluation scores through the frozen map, as the package maps them
  same(Array.from(h8.transform([0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2])), [1, 1, 0.5, 0.5, 0.5, 0.5, 0, 0]);
  assert.throws(() => new api.HistogramCalibrator(0).fit(VAL8, OUT8), /num_bins must be an int >= 1, got 0/);
  assert.throws(() => new api.HistogramCalibrator(5).fit([0.5], [2]), /outcome must be 0 or 1, got 2/);
  // fitting the same map on the EVALUATION split gives other parameters: the
  // validation-only discipline is a real constraint, not a formality
  const val = new api.PlattCalibrator().fit(at(data.data.split.validation), yAt(data.data.split.validation));
  const wrong = new api.PlattCalibrator().fit(at(data.data.split.evaluation), yAt(data.data.split.evaluation));
  assert.notStrictEqual(wrong.fitReport(), val.fitReport(), 'a map fit on the evaluation split differs from the frozen one');
  const res = A.labs.run(ID, { instrument: 'inverted-v1', calibrator: 'platt', num_bins: 10, tau: 0.5 });
  assert.strictEqual(res.fit.report, val.fitReport(), 'the lab fits on the validation split, as it claims');
  assert.deepStrictEqual([res.fit.a, res.fit.b], [-14.1901, 7.5114]);
  // the identity map is the baseline every other map must beat on the evaluation split
  const identity = new api.IdentityCalibrator().fit(VAL8, OUT8);
  same(Array.from(identity.transform(VAL8)), VAL8);
  assert.strictEqual(identity.fitReport(), 'identity (no parameters; validation accuracy 0.5000)');
  assert.throws(() => api.calibratorFromConfig('isotonic'), /unknown calibrator kind 'isotonic'; supported: identity, platt, histogram/);
});

test('P03: a bad parameter reports, never throws', () => {
  const { A } = lab(ID);
  const base = { instrument: 'well-calibrated-v1', calibrator: 'identity', num_bins: 10, tau: 0.5 };
  for (const [patch, re] of [
    [{ num_bins: 0 }, /num_bins must be an int >= 1, got 0/],
    [{ num_bins: 2.5 }, /num_bins must be an int >= 1, got 2.5/],
    [{ num_bins: NaN }, /num_bins must be an int >= 1, got NaN/],
    [{ tau: 1.5 }, /tau must be in \[0, 1\], got 1\.5/],
    [{ tau: -0.1 }, /tau must be in \[0, 1\], got -0\.1/],
    [{ tau: NaN }, /tau must be a number, got NaN/],
    [{ calibrator: 'isotonic' }, /unknown calibrator kind 'isotonic'/],
    [{ instrument: 'well-calibrated-v2' }, /instrument 'well-calibrated-v2' not in case set \(available: well-calibrated-v1, overconfident-v1, inverted-v1\)/],
  ]) {
    const res = A.labs.run(ID, { ...base, ...patch });
    assert.match(res.error, re, JSON.stringify(patch));
  }
  // ... and defaults are the preregistered ones
  same(A.labs.run(ID, {}), A.labs.run(ID, base));
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  assert.strictEqual(A.labs.has(ID), true);
  assert.ok(A.labs.ids().includes(ID));
});

test('P03: the headline and the edges — the inverted signal is worse than answering everything; a gate above every score has no selective risk', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const run = (p) => A.labs.run(ID, p);
  const honest = run({ instrument: 'well-calibrated-v1', calibrator: 'identity' });
  const over = run({ instrument: 'overconfident-v1', calibrator: 'identity' });
  const inverted = run({ instrument: 'inverted-v1', calibrator: 'identity' });
  // H2 (the pinned headline): AURC 0.7178 above the full-coverage risk 0.4000
  assert.ok(inverted.selection.aurc > inverted.selection.full_coverage_risk, 'gating on the inverted instrument is worse than answering everything');
  same([inverted.selection.aurc, inverted.selection.oracle_aurc, inverted.selection.aurc_gap, inverted.selection.full_coverage_risk], [0.7178, 0.1001, 0.6178, 0.4]);
  assert.ok(honest.selection.aurc < honest.selection.full_coverage_risk, 'the honest gate beats answering everything on average');
  same([honest.selection.aurc, honest.selection.full_coverage_risk], [0.1308, 0.4]);
  // H1: the instruments separate under identity on the evaluation split
  same([honest.reliability.ece, over.reliability.ece, honest.proper.brier, over.proper.brier], [0.1127, 0.1915, 0.1189, 0.1637]);
  // a monotone map preserves the ranking: identical AURC for well-calibrated and overconfident
  assert.strictEqual(over.selection.aurc, honest.selection.aurc);
  // H3: a fitted map earns its parameters by beating identity on the evaluation split
  const invertedPlatt = run({ instrument: 'inverted-v1', calibrator: 'platt' });
  same([inverted.proper.brier, invertedPlatt.proper.brier], [0.5609, 0.0968]);
  assert.ok(invertedPlatt.proper.brier < inverted.proper.brier && invertedPlatt.proper.log_loss < inverted.proper.log_loss);
  assert.strictEqual(invertedPlatt.selection.aurc, honest.selection.aurc, 'Platt recovers the inverted instrument because it flips the slope: the ranking is the well-calibrated one again');
  // ECE is a binning artifact: at K = 1 it is the absolute mean gap, whatever the map
  for (const instrument of INSTRUMENTS) {
    for (const map of MAPS) {
      const one = run({ instrument, calibrator: map, num_bins: 1 });
      assert.strictEqual(one.reliability.rows.length, 1);
      assert.strictEqual(one.reliability.ece, Math.abs(one.proper.mean_gap), `${instrument}/${map}: ECE at K=1 is |mean gap|`);
      const ten = run({ instrument, calibrator: map, num_bins: 10 });
      if (map === 'identity') assert.notStrictEqual(ten.reliability.ece, one.reliability.ece, `${instrument}: ECE depends on K`);
      const twenty = run({ instrument, calibrator: map, num_bins: 20 });
      assert.ok(twenty.reliability.rows.length >= ten.reliability.rows.length, `${instrument}/${map}: more bins never lose rows`);
      if (map === 'identity') assert.ok(twenty.reliability.rows.length > ten.reliability.rows.length, `${instrument}: finer bins split the raw scores further`);
      if (map === 'histogram') assert.strictEqual(twenty.reliability.rows.length, ten.reliability.rows.length, `${instrument}/histogram: a map with three distinct outputs fills three bins whatever K is`);
    }
  }
  // a score of exactly 1 lands in the last bin: [0.9, 1.0) holds the five top scores
  const last = honest.reliability.rows[honest.reliability.rows.length - 1];
  same([last[0], last[1], last[2]], [0.9, 1, 5]);
  // tau above every score: nothing answered — selective risk is undefined and the
  // package says to report coverage 0 instead; every correct item is a false abstention
  const gate = run({ instrument: 'well-calibrated-v1', calibrator: 'platt', tau: 1 });
  same([gate.policy.answered, gate.policy.coverage, gate.policy.selective_risk, gate.policy.risk_interval, gate.policy.false_abstentions, gate.policy.false_abstention_rate], [0, 0, null, null, 18, 0.6]);
  assert.ok(gate.items.every((it) => !it.answered), 'under Platt no score reaches 1, so the gate declined the whole set');
  const gateId = run({ instrument: 'well-calibrated-v1', calibrator: 'identity', tau: 1 });
  same(gateId.items.filter((it) => it.answered).map((it) => it.id), ['CC-036', 'CC-056', 'CC-060'], 'under identity, tau = 1 answers exactly the items scored 1.0');
  // the package's own guidance for that operating point, as the port raises it
  const policy = api.thresholdPolicy([0.1, 0.5, 0.99], [1, 0, 1], 1.0);
  assert.throws(() => policy.selectiveRisk(), /selective risk is undefined when nothing is answered \(tau above every score\); report coverage 0 instead/);
  assert.strictEqual(policy.coverage, 0);
  assert.strictEqual(policy.falseAbstentionRate(), 2 / 3);
  same([policy.answered, policy.errors, policy.false_abstentions, policy.total], [0, 0, 2, 3]);
  const tau = api.thresholdPolicy([0.5, 0.5, 0.4], [1, 0, 1], 0.5); // answer iff s >= tau: a tie answers
  same([tau.answered, tau.errors, tau.false_abstentions, tau.selectiveRisk()], [2, 1, 1, 0.5]);
  // tau = 0 answers everything: selective risk IS the full-coverage risk, no false abstention
  const all = run({ instrument: 'inverted-v1', calibrator: 'identity', tau: 0 });
  same([all.policy.answered, all.policy.selective_risk, all.policy.false_abstentions, all.policy.false_abstention_rate], [30, 0.4, 0, 0]);
  // the half-even tie: a rate of 1/16 prints 0.062, as the package prints it (toFixed gives 0.063)
  same([api.pyRound(0.0625, 3), api.pyRound(0.1875, 3), api.pyRound(-0.0625, 3), api.pyRound(14.190107744340132, 4), api.pyFix(0.4666666666666667, 4), api.pyFix(0.0625, 3)], [0.062, 0.188, -0.062, 14.1901, '0.4667', '0.062']);
  assert.ok(Object.is(api.pyRound(-1e-17, 3), 0) && Object.is(api.pyRound(-0, 4), 0), 'never a signed zero');
  assert.strictEqual((0.0625).toFixed(3), '0.063', 'which is why the port does not round with toFixed');
});
