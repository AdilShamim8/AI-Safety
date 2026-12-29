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
  for (const f of ['js/core/util.js', 'js/core/data.js', 'js/labs/registry.js', `js/labs/${id}.js`]) loadScript(ctx, f);
  const data = labData(id);
  ctx.ACADEMY_DEFINE(`labs.${id}`, data);
  return { A: ctx.Academy, data };
}

const ID = 'feature-probe';
const SITES = ['s1', 's2', 's3'];
const key = (b, s) => `${b.toFixed(2)}/${s.toFixed(2)}`;
const ZEROS = [0, 0, 0, 0];

test('P06 feature-probe: every weight, probe accuracy, count and interval of every grid configuration equals what the Python package computed', () => {
  const { A, data } = lab(ID);
  const exp = data.data.expected.configs;
  const api = A.labs.def(ID).api;
  assert.strictEqual(A.labs.def(ID).project, 'P06');
  assert.strictEqual(data.id, ID);
  assert.strictEqual(data.day, 'day-13');
  const { b_agreement: B, sigma_a: S } = data.data.grid;
  same(api.SITES, SITES);
  same(B, [0.5, 0.6, 0.7, 0.8, 0.9, 1.0], 'the spurious-correlation grid: 0.5 to 1.0 in steps of 0.1');
  same(S, [0.4, 1.2, 2.0], 'the noise grid: the package\'s SIGMA_A and one step either side');
  assert.deepStrictEqual(Object.keys(exp).sort(), B.flatMap((b) => S.map((s) => key(b, s))).sort(), 'every (b_agreement, sigma_a) cell has expected values');

  // three runs (one per noise level): each row sweep covers six configurations,
  // the column sweep the other two — so all 18 are compared through run()
  for (const sigma of S) {
    const res = A.labs.run(ID, { sigma_a: sigma, site: 's2' });
    assert.ok(!res.error, res.error);
    assert.strictEqual(res.sigma, sigma);
    res.row.forEach((c, i) => {
      assert.strictEqual(c.b, B[i]);
      same(c, exp[key(B[i], sigma)], `b_agreement ${B[i]}, sigma_a ${sigma}`);
    });
    res.column.forEach((c, j) => {
      assert.strictEqual(c.sigma, S[j]);
      same(c, exp[key(0.9, S[j])], `b_agreement 0.9, sigma_a ${S[j]} (column)`);
    });
    assert.strictEqual(res.row.length, B.length);
    assert.strictEqual(res.column.length, S.length);
    same(res.config, exp[key(0.9, sigma)], 'the current configuration');
    assert.strictEqual(res.key, key(0.9, sigma));
  }
  // the site knob selects the detail trace only: every site, same configuration
  for (const site of SITES) {
    const res = A.labs.run(ID, { site });
    assert.strictEqual(res.site, site);
    same(res.config, exp[key(0.9, 1.2)], `site ${site}: the same configuration`);
    assert.strictEqual(res.trace.length, res.config.n_heldout, 'one trace row per held-out example');
    assert.strictEqual(res.trace.filter((r) => r.changed).length, res.config.clamp[site].k, 'the trace\'s changed decisions are the clamp\'s k');
  }
  // keys of a configuration, in the order the generator emits them
  assert.deepStrictEqual(Object.keys(exp[key(0.9, 1.2)]), ['b', 'sigma', 'n_train', 'n_heldout', 'readout', 'probes', 'probe_cells', 'agreement', 'accuracy', 'clamp']);
  assert.deepStrictEqual(exp[key(0.9, 1.2)].n_train, 400);
  assert.deepStrictEqual(exp[key(0.9, 1.2)].n_heldout, 200);
});

test('P06: the defaults reproduce the README\'s pinned headline — and the headline is "a probe reads what the decision does not use"', () => {
  const { A, data } = lab(ID);
  const P = data.data.expected.printed;
  const api = A.labs.def(ID).api;
  const f3 = api.fmt3;
  const res = A.labs.run(ID, {});                     // the defaults: b_agreement 0.9, sigma_a 1.2 (SIGMA_A), site s2
  assert.ok(!res.error, res.error);
  assert.strictEqual(res.b, 0.9);
  assert.strictEqual(res.sigma, data.data.organism.sigma_a);
  const [w0, w1] = res.config.readout.w;
  assert.strictEqual(`w_a = ${f3(w0)} ${res.config.readout.shortcut ? '<' : '>='} w_b = ${f3(w1)}`, P.readout);
  assert.strictEqual(P.readout, 'w_a = 2.247 < w_b = 2.661');
  assert.strictEqual(`s1 (core) ${f3(res.config.probes.s1)} vs s2 (spurious) ${f3(res.config.probes.s2)}`, P.probes);
  assert.strictEqual(P.probes, 's1 (core) 0.825 vs s2 (spurious) 0.915');
  // the pinned table is in the project README (its bold markers stripped)
  const readme = readFileSync(join(ACADEMY, '..', 'projects', 'p06-causal-interpretability-study', 'README.md'), 'utf8').replace(/\*\*/g, '');
  for (const line of [P.readout, P.probes]) assert.ok(readme.includes(line), `the README carries the pinned line: ${line}`);

  // the structure of the headline, at the README's own organism
  const { clamp: cl, probes: pr, accuracy } = res.config;
  assert.deepStrictEqual([pr.s1, pr.s2, pr.s3], [0.825, 0.915, 0.915]);
  assert.deepStrictEqual([cl.s1.k, cl.s1.n, cl.s2.k, cl.s2.n, cl.s3.k, cl.s3.n], [0, 200, 44, 200, 97, 200], 'the s1 probe reads 82.5% while clamping s1 changes NOT ONE decision; the decision runs through s2');
  assert.deepStrictEqual([cl.s1.acc, cl.s2.acc, cl.s3.acc], [0.915, 0.815, 0.52], 'accuracy after the clamp: s1 free, s2 costs 10 points, s3 falls to the base rate');
  assert.strictEqual(accuracy.clean, 0.915);
  assert.strictEqual(res.config.readout.shortcut, true, 'w_b > w_a: the shortcut is learned');
  assert.ok(cl.s1.ci[1] < 0.02 && pr.s1 > 0.8, 'the Wilson interval of the s1 clamp sits at the floor while its probe reads well above chance');

  // two more cells of the grid, as the package computes them
  const redundant = A.labs.run(ID, { b_agreement: 1.0, sigma_a: 0.4 }).config;
  assert.deepStrictEqual([redundant.probes.s1, redundant.probes.s2], [1, 1], 'both channels read the label perfectly');
  assert.ok(redundant.readout.shortcut && redundant.clamp.s1.k === 0 && redundant.clamp.s2.k <= 1, '... and neither clamp changes a decision: redundancy, which a necessity test cannot see');
  const against = A.labs.run(ID, { b_agreement: 0.7, sigma_a: 2.0 }).config;
  assert.strictEqual(against.readout.shortcut, false, 'the readout leans on a');
  assert.ok(against.probes.s2 > against.probes.s1, '... although the probe at the other site reads the label better');
  assert.ok(against.clamp.s1.k > against.clamp.s2.k, '... and the clamps side with the readout, not with the probes\' ranking');
});

test('P06: a bad parameter is reported, never thrown; off-grid knobs are refused, not interpolated', () => {
  const { A } = lab(ID);
  assert.match(A.labs.run(ID, { b_agreement: 0.85 }).error, /b_agreement must be one of 0\.5, 0\.6, 0\.7, 0\.8, 0\.9, 1 .*\(got 0\.85\)/);
  assert.match(A.labs.run(ID, { sigma_a: 1.5 }).error, /sigma_a must be one of 0\.4, 1\.2, 2 .*\(got 1\.5\)/);
  assert.match(A.labs.run(ID, { sigma_a: 'half' }).error, /sigma_a must be a number \(got half\)/);
  assert.match(A.labs.run(ID, { site: 's9' }).error, /unknown site s9 \(s1, s2, s3\)/);
  assert.match(A.labs.run(ID, { site: 's0' }).error, /unknown site s0 \(s1, s2, s3\)/, 'the raw embedding is not one of the lab\'s sites');
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  assert.strictEqual(A.labs.has(ID), true);
  assert.ok(A.labs.ids().includes(ID));
  // the number input's stepper produces 0.7999999999999999 for "0.8": snapped to the grid point
  const stepped = A.labs.run(ID, { b_agreement: 0.5 + 0.1 * 3 });
  assert.ok(!stepped.error, stepped.error);
  assert.strictEqual(stepped.b, 0.8);
  same(stepped.config, A.labs.run(ID, { b_agreement: 0.8 }).config);
});

test('P06: the clamp is the package\'s patch mechanism with the zero vector — semantics, the trivial site, and the Wilson interval', () => {
  const { A, data } = lab(ID);
  const api = A.labs.def(ID).api;
  const org = data.data.organism;
  same(org.clamp, ZEROS, 'the reference the generator clamped with');
  // forward's patch semantics, as the package defines them (values leave the vm
  // realm: compare by value, never by prototype)
  const x = [1.3, 1.0, 0.4];
  const base = api.forward(org, x);
  const clamped = api.forward(org, x, ['s2', ZEROS]);
  same(clamped.s2, ZEROS, 'the clamp landed at s2');
  same([clamped.s0, clamped.s1], [base.s0, base.s1], 'upstream untouched');
  assert.notStrictEqual(JSON.stringify(clamped.s3), JSON.stringify(base.s3), 'downstream moved');
  // s3 is the readout's own input: clamped to zeros the logit is the bias, so
  // every decision equals the bias's sign and the accuracy is the label's base rate
  const res = A.labs.run(ID, { site: 's3' });
  const c = res.config.readout.c;
  const all = res.trace.every((r) => r.clamped === (c > 0 ? 1 : 0));
  assert.ok(all, 'every clamped decision is the bias\'s sign');
  const ones = data.data.slices[key(0.9, 1.2)].heldout.filter((e) => e[3] === 1).length;
  assert.strictEqual(res.config.clamp.s3.k, res.trace.filter((r) => r.clean !== (c > 0 ? 1 : 0)).length);
  assert.strictEqual(res.config.clamp.s3.acc, ones / 200);
  assert.strictEqual(ones, 104);
  // the Wilson interval as the package computes it (tests/test_patch_audit.py pins 0.1771 / 0.2931 for 46/200)
  const [lo, hi] = api.wilson(46, 200, org.z);
  assert.ok(Math.abs(lo - 0.1771) < 5e-4 && Math.abs(hi - 0.2931) < 5e-4);
  same(api.wilson(0, 0), [0, 1]);
  // api.onGrid is the knob rule: a grid point within 1e-9 snaps, anything else throws
  assert.strictEqual(api.onGrid(1.2000000000000002, 'sigma_a', [0.4, 1.2, 2.0], 1.2), 1.2);
  assert.throws(() => api.onGrid(2.4, 'sigma_a', [0.4, 1.2, 2.0], 1.2), /sigma_a must be one of/);
  assert.strictEqual(api.onGrid(undefined, 'sigma_a', [0.4, 1.2, 2.0], 1.2), 1.2, 'an absent knob takes the default');
  // the probe IS what the package computes at s2: b's sign agreement with the label on the slice
  const held = data.data.slices[key(0.9, 1.2)].heldout;
  const bSign = held.filter((e) => (e[1] > 0) === (e[3] === 1)).length / held.length;
  assert.strictEqual(res.config.probes.s2, bSign);
  assert.strictEqual(api.probe(org, 's2', held), bSign);
  // the raw Newton port and the shipped organism reproduce the README's weights at 6 places
  const ro = api.fitReadout(org, data.data.slices[key(0.9, 1.2)].train);
  same(ro.w.map(api.fmt3), ['2.247', '2.661', '0.286', '0.064']);
});
