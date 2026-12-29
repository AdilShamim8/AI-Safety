// Labs: every in-browser port is held to the expected values the project's
// Python package computes (written into the lab data by
// scripts/build_academy_data.py, whose freshness is a Python test).
import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadScript, makeContext, ACADEMY } from './harness.mjs';

// the port runs in a vm realm: deepStrictEqual fails across realms, so every
// array and object is compared by JSON.stringify
const same = (a, b, m) => assert.strictEqual(JSON.stringify(a), JSON.stringify(b), m);

function labData(id) {
  const m = readFileSync(join(ACADEMY, 'data', 'labs', `${id}.js`), 'utf8')
    .match(/^ACADEMY_DEFINE\("[^"]+", (.*)\);\s*$/s);
  return JSON.parse(m[1]);
}

function lab(id) {
  const ctx = makeContext();
  for (const f of ['js/core/util.js', 'js/core/data.js', 'js/labs/registry.js', `js/labs/${id}.js`]) loadScript(ctx, f);
  const data = labData(id);
  ctx.ACADEMY_DEFINE(`labs.${id}`, data);
  return { A: ctx.Academy, data, api: ctx.Academy.labs.def(id).api };
}

const ID = 'shift-audit';
const GROUPS = ['id_g0', 'id_g1', 'ood_g0', 'ood_g1'];
const SLICES = ['id', 'ood', 'id_g0', 'id_g1', 'ood_g0', 'ood_g1'];

// one audit as the lab data holds it: every slice (count, rate, interval, realized
// base rate), both ECEs, both worst-group gaps, the reweighting, the paired
// ledger, and the fitted weights at the generator's 6 places
function auditEquals(api, res, a, where) {
  same(Object.keys(res.base.slices), SLICES, `${where}: the six slices`);
  for (const part of ['base', 'mitigated']) {
    same(res[part], a[part], `${where}: ${part} — slices, ECE and worst-group gaps`);
    res.models[part].forEach((w, i) => assert.strictEqual(api.round6(w), a.models[part][i], `${where}: ${part} weight ${i}`));
  }
  same(res.weights, a.weights, `${where}: the reweighting`);
  same(res.paired, a.paired, `${where}: the paired ledger`);
  // the paired ledger runs over the OOD groups and accounts for every change
  for (const g of ['ood_g0', 'ood_g1', 'ood']) {
    assert.strictEqual(res.paired[g].n, res.base.slices[g].n, `${where}: the ledger runs over ${g}`);
    assert.strictEqual(res.base.slices[g].k + res.paired[g].fixed - res.paired[g].broken, res.mitigated.slices[g].k, `${where}: ${g} base + fixed − broken = mitigated`);
  }
}

test('P09 shift-audit: every slice, ECE, worst-group gap, reweighting, paired count and fitted weight of every expected seed equals what the Python package computed', () => {
  const { A, data, api } = lab(ID);
  const exp = data.data.expected;
  assert.ok(exp.seeds.length >= 12, 'the seed sweep is pinned');
  // the port's constants are the package's, read from its source by the generator
  const dep = data.data.deployment;
  same(api.DRAWS.map((c) => [c.name, c.n, c.group, c.rate, c.flip, c.noise]),
    dep.draws.map((c) => [c.name, c.n, c.group, c.y_rate, c.spurious_flip, c.x1_noise]), "make_deployment's four draws");
  assert.strictEqual(api.X2_NOISE, dep.x2_noise);
  same([api.Z, api.EPOCHS, api.LR, api.BINS, api.STRENGTH], [dep.z, dep.epochs, dep.lr, dep.bins, dep.strength]);
  assert.strictEqual(api.SEED_MAX, dep.seed_max);
  for (const s of exp.seeds) {
    const res = A.labs.run(ID, { seed: s.seed });
    assert.ok(!res.error, res.error);
    same([res.seed, res.threshold, res.strength, res.severity], [s.seed, 0.5, dep.strength, 1]);
    auditEquals(api, res, s.audit, `seed ${s.seed}`);
  }
  // the pinned seed's run is the README's; any other seed is a different deployment
  assert.strictEqual(A.labs.run(ID, { seed: exp.seeds[0].seed }).pinned, true);
  assert.strictEqual(A.labs.run(ID, { seed: exp.seeds[1].seed }).pinned, false);
});

test("P09: the pinned seed-11 deployment is the package's, example by example — regenerated on CPython's seeded Mersenne Twister, not shipped", () => {
  const { api, data: labObj } = lab(ID);
  const f = labObj.data.fixture;
  same(Object.keys(f), GROUPS, 'the four draws');
  same(GROUPS.map((g) => f[g].y.length), [500, 500, 250, 250], 'the draw sizes');
  const d = api.makeDeployment(11);
  for (const g of GROUPS) {
    same(d[g].map((e) => e[0]), f[g].x1, `${g}: x1 (the core feature, to 6 places)`);
    same(d[g].map((e) => e[1]), f[g].x2, `${g}: x2 (the spurious feature, to 6 places)`);
    same(d[g].map((e) => e[2]), f[g].y, `${g}: the labels`);
    assert.ok(d[g].every((e) => e[3] === (g.endsWith('g0') ? 0 : 1)), `${g}: the group tag`);
  }
  same(GROUPS.map((g) => d[g].filter((e) => e[2] === 1).length), [165, 322, 90, 182], 'the realized base rates');
  // known draws (CPython 3.12): random.Random(11).random() three times, and its first gauss values
  const r11 = new api.MT(11);
  same([r11.random(), r11.random(), r11.random()], [0.4523795535098186, 0.559772386080496, 0.9242105840237294]);
  same([new api.MT(11).gauss(0, 1.4), new api.MT(11).gauss(0, 1.4)], [-1.713701745999551, -1.713701745999551], 'two uniforms per pair; the second normal is cached for the next call');
  assert.strictEqual(new api.MT(11).gauss(0, 0.5), -0.6120363378569825);
  same([new api.MT(4294967295).getrandbits(32), new api.MT(4294967295).getrandbits(9)], [2728839433, 325]);
  assert.throws(() => new api.MT(-1), /seed/);
  assert.throws(() => new api.MT(2.5), /seed/);
  // the drawn examples carry the package's structure: x1 is the label's sign plus noise
  const mid = (xs) => xs.slice().sort((a, b) => a - b)[Math.floor(xs.length / 2)];
  const e0 = d.id_g0;
  assert.ok(mid(e0.filter((e) => e[2] === 1).map((e) => e[0])) > 0 && mid(e0.filter((e) => e[2] === 0).map((e) => e[0])) < 0, 'the core feature points at the label');
});

test('P09: the knob settings at the pinned seed — thresholds, reweighting strengths, shift severities and mixed settings — equal the package', () => {
  const { A, data, api } = lab(ID);
  const exp = data.data.expected;
  assert.ok(exp.knobs.length >= 16, 'every dial is pinned');
  for (const k of exp.knobs) {
    const res = A.labs.run(ID, { threshold: k.threshold, strength: k.strength, severity: k.severity });
    assert.ok(!res.error, res.error);
    auditEquals(api, res, k.audit, `threshold ${k.threshold}, strength ${k.strength}, severity ${k.severity}`);
  }
  // the shift dial's sweep at the README's threshold, and the ECE bins at the defaults
  const res = A.labs.run(ID, {});
  same(res.sweep.map((s) => s.severity), api.SWEEP, 'the dial runs 0 to 1 in tenths');
  assert.strictEqual(exp.sweep.length, api.SWEEP.length);
  res.sweep.forEach((s, i) => {
    same(s, exp.sweep[i], `sweep point ${s.severity}`);
  });
  same([res.sweep[10].base.ood_g0, res.sweep[10].base.ood_g1, res.sweep[10].base.worst, res.sweep[10].base.average],
    [res.base.slices.ood_g0.rate, res.base.slices.ood_g1.rate, res.base.ood_groups.worst, res.base.ood_groups.average], 'the dial at 1 is the committed flip: the audit itself');
  for (const part of ['base', 'mitigated']) {
    same(res.bins[part].id, exp.bins[part].id.bins, `${part}: the ID reliability bins`);
    same(res.bins[part].ood, exp.bins[part].ood.bins, `${part}: the OOD reliability bins`);
    // the bins are the ECE: the weighted shares add up to the package's total
    assert.ok(Math.abs(res.bins[part].ood.reduce((t, r) => t + r.contribution, 0) - res[part].ece_ood) < 1e-5, `${part}: the OOD bins sum to ECE`);
    assert.strictEqual(res.bins[part].ood.reduce((t, r) => t + r.n, 0), res.base.slices.ood.n, `${part}: every OOD example sits in one bin`);
  }
});

test("P09: the defaults reproduce the README's pinned run and its three prints, digit for digit, and every README row the package agrees with", () => {
  const { A, data, api } = lab(ID);
  const exp = data.data.expected;
  const res = A.labs.run(ID, {}); // the defaults are the README's setting
  assert.ok(!res.error, res.error);
  assert.strictEqual(res.pinned, true, "seed 11, threshold 0.5, the package's strength, the full flip");
  const p = exp.pinned;
  const b = res.base, m = res.mitigated;
  same([b.slices.id.rate, b.slices.ood.rate, b.ood_groups.worst, b.ood_groups.average, b.ood_groups.gap, b.ece_id, b.ece_ood, m.ood_groups.worst, m.ood_groups.average],
    [p.id_acc, p.ood_acc, p.worst_group, p.average_group, p.group_gap, p.ece_id, p.ece_ood, p.mitigated_worst, p.mitigated_average], 'ShiftAuditResult, field for field');
  same([b.slices.id.lo, b.slices.id.hi], p.id_ci, 'the ID interval');
  same([b.slices.ood.lo, b.slices.ood.hi], p.ood_ci, 'the OOD interval');
  assert.ok(b.slices.ood.hi < b.slices.id.lo, 'disjoint: the shift drop is real');
  assert.ok(b.ood_groups.worst < b.ood_groups.average, 'the aggregate hides the group');
  assert.ok(b.ece_ood > 2 * b.ece_id, 'calibration degrades under the shift');
  assert.ok(m.ood_groups.worst <= b.ood_groups.worst && m.ood_groups.average < b.ood_groups.average, 'the half-recipe fails honestly');
  // the README's command prints as the README prints it ("Run it": f'ID {r.id_acc:.3f} vs OOD {r.ood_acc:.3f}' …)
  same(res.lines, exp.printed, "the README's three lines");
  same(exp.printed, ['ID 0.899 vs OOD 0.674', 'worst-group 0.612; ECE 0.039 -> 0.115', 'DRO-lite mitigated worst: 0.608 (the half-recipe fails)'], 'the README command, as pinned');
  // every README row at the README's precision (.3f, ties to even)
  const rows = exp.readme.rows;
  same(rows.map((r) => r.instrument), ['ID accuracy', 'OOD accuracy', 'ID groups', 'OOD worst-group', 'ECE', 'Mitigated (DRO-lite) OOD worst'], "the README's six rows");
  const s = b.slices;
  const got = {
    'ID accuracy': [s.id.rate, s.id.lo, s.id.hi],
    'OOD accuracy': [s.ood.rate, s.ood.lo, s.ood.hi],
    'ID groups': [s.id_g0.rate, s.id_g0.lo, s.id_g0.hi, s.id_g1.rate, s.id_g1.lo, s.id_g1.hi, s.id.rate],
    'OOD worst-group': [b.ood_groups.worst, b.ood_groups.average],
    ECE: [b.ece_id, b.ece_ood],
    'Mitigated (DRO-lite) OOD worst': [m.ood_groups.worst, b.ood_groups.worst, m.ood_groups.average],
  };
  rows.forEach((row) => {
    same(got[row.instrument].map(api.fmt3), row.package, `${row.instrument}: the port prints what the package prints`);
    // the README's own numbers wherever they agree with the package; where they
    // do not, the port sides with the package and the disagreement is on record
    if (row.match) same(row.package, row.readme, `${row.instrument}: the README row`);
    else assert.notDeepStrictEqual(row.package, row.readme, `${row.instrument}: a README/package disagreement is recorded, not hidden`);
  });
  same(exp.readme.id_groups, b.id_groups, "the package's ID-group gap, as the README's 'ID groups' row reads it");
  assert.strictEqual(exp.tests_named, 6, 'the README names six pinned tests');
  // Python's '.3f' on the exact double: an exact tie goes to even, where toFixed goes up
  same([0.0625, 0.1875, 0.5625, 0.6875, 0.8125, 0.9375, -0.0625, 0.9625, 0.255].map(api.fmt3), ['0.062', '0.188', '0.562', '0.688', '0.812', '0.938', '-0.062', '0.963', '0.255']);
});

test('P09: a bad parameter is reported, never thrown, and the edges behave as the package does', () => {
  const { A, data, api } = lab(ID);
  const run = (p) => A.labs.run(ID, p);
  const exp = data.data.expected;
  const dep = data.data.deployment;
  const at = (t, m, s) => exp.knobs.find((k) => k.threshold === t && k.strength === m && k.severity === s);
  assert.match(run({ seed: -1 }).error, /seed must be between 0 and 9999 \(got -1\)/);
  assert.match(run({ seed: 4.5 }).error, /seed must be a whole number/);
  assert.match(run({ seed: 10000 }).error, /seed must be between/);
  assert.match(run({ seed: 'eleven' }).error, /seed must be a number \(got eleven\)/);
  assert.match(run({ threshold: 0 }).error, /threshold must be between 0\.05 and 0\.95/);
  assert.match(run({ threshold: 1 }).error, /threshold must be between/);
  assert.match(run({ strength: -0.5 }).error, /strength must be between 0 and 5/);
  assert.match(run({ strength: 6 }).error, /strength must be between/);
  assert.match(run({ severity: 1.5 }).error, /severity must be between 0 and 1/);
  assert.match(run({ severity: 'full' }).error, /severity must be a number/);
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  assert.strictEqual(run({}).pinned, true, 'empty parameters are the README\'s run');
  // m = 0: weight 1 everywhere, so the "mitigated" model is the base model
  const zero = run({ threshold: 0.5, strength: 0, severity: 1 });
  auditEquals(api, zero, at(0.5, 0, 1).audit, 'strength 0');
  assert.strictEqual(zero.weights.weight, 1);
  same(zero.models.mitigated, zero.models.base, 'no reweighting, no second model');
  same(zero.paired, { ood_g0: { n: 250, fixed: 0, broken: 0 }, ood_g1: { n: 250, fixed: 0, broken: 0 }, ood: { n: 500, fixed: 0, broken: 0 } }, 'nothing fixed, nothing broken');
  // the dial's 0 keeps labels and noise and moves x2 only: no label shift by construction
  const off = run({ severity: 0 });
  const pinned = exp.seeds[0].audit.base.slices;
  same([off.base.slices.ood_g0.positives, off.base.slices.ood_g1.positives, off.base.slices.id_g0.positives, off.base.slices.id_g1.positives],
    [pinned.ood_g0.positives, pinned.ood_g1.positives, pinned.id_g0.positives, pinned.id_g1.positives], 'the base rates do not move with the dial');
  same(off.base.slices.id, pinned.id, 'the dial leaves the ID slices alone');
  same(off.base.ece_id, exp.pinned.ece_id);
  assert.strictEqual(off.pinned, false);
  // the range bounds themselves are accepted
  const bounds = run({ threshold: 0.05, strength: 5, severity: 0 });
  assert.ok(!bounds.error, bounds.error);
  same([bounds.threshold, bounds.strength, bounds.severity], [0.05, 5, 0]);
  // a high threshold moves the burden between the groups and can change the worst group
  const high = run({ threshold: 0.7 });
  auditEquals(api, high, at(0.7, dep.strength, 1).audit, 'threshold 0.7');
  assert.strictEqual(high.base.ood_groups.worst_group, 1, 'at 0.7 group 1 becomes the worst OOD group');
  assert.strictEqual(high.base.ood_groups.worst, high.base.slices.ood_g1.rate);
  // a stronger reweighting does not lift the OOD worst group at the README's seed
  const strong = run({ strength: 5 });
  auditEquals(api, strong, at(0.5, 5, 1).audit, 'strength 5');
  assert.ok(strong.weights.weight > 1.5 && strong.mitigated.ood_groups.worst < exp.pinned.mitigated_worst && strong.mitigated.ood_groups.average < exp.pinned.mitigated_average, 'the weight grows; the OOD worst group and the average fall');
  assert.strictEqual(strong.pinned, false);
  assert.strictEqual(A.labs.has(ID), true);
  assert.ok(A.labs.ids().includes(ID));
  assert.strictEqual(A.labs.def(ID).project, 'P09');
  // the package's arithmetic on known values (tests/test_shift_audit.py pins 46/200 and 0/150)
  const w = api.wilson(46, 200);
  assert.ok(Math.abs(w[0] - 0.1771) < 5e-4 && Math.abs(w[1] - 0.2931) < 5e-4, 'wilson_interval(46, 200) as the package pins it');
  same(api.wilson(0, 0), [0, 1]);
  same(api.wilson(899, 1000).map(api.round6), exp.pinned.id_ci, 'Wilson 899/1000 as the package rounds it');
  same(api.wilson(0, 150).map(api.round6), [0, 0.024971], 'the zero-numerator bound');
  // Python's round(x, 6): correctly rounded on the exact double (0.1234575 sits just
  // below the tie and rounds down; x * 1e6 would call it a tie and round up), an
  // exact tie to even — where toFixed rounds a tie up
  same([0.0078125, 0.0390625, -0.0078125, 1.2345675, 0.1234565, 0.1234575, 2.5e-7, -0.0].map(api.round6), [0.007812, 0.039062, -0.007812, 1.234568, 0.123456, 0.123457, 0, 0]);
});
