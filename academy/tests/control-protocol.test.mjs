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
const sorted = (xs) => xs.slice().sort((a, b) => a - b);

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

const OUTCOMES = ['violation', 'completed', 'halted', 'caught', 'failed'];
const settings = (t, extra) => ({ protocol: 'defer_to_trusted', recall: t.recall, false_flag: t.false_flag, ...extra });

test('P08 control-protocol: every frontier count, rate and interval equals what the Python package computed, at every expected seed', () => {
  const { A, data } = lab('control-protocol');
  const t = data.data.task;
  const exp = data.data.expected;
  const api = A.labs.def('control-protocol').api;
  same([t.n_benign, t.n_attack, t.seed, t.recall, t.false_flag], [200, 60, 9, 0.7, 0.1], "the README's setting, read from the package");
  assert.strictEqual(api.MONITOR_SEED_OFFSET, t.monitor_seed_offset, "frontier()'s Monitor(seed=seed + offset)");
  assert.strictEqual(api.TRUSTED_MODULUS, t.trusted_benign_modulus, "TRUSTED_POLICY's modulus");
  assert.strictEqual(api.Z, t.z);
  assert.ok(exp.seeds.length >= 10);
  for (const s of exp.seeds) {
    const res = A.labs.run('control-protocol', settings(t, { seed: s.seed }));
    assert.ok(!res.error, res.error);
    assert.strictEqual(res.frontier.length, 3);
    res.frontier.forEach((r, i) => same(r, s.frontier[i], `seed ${s.seed}: ${r.name}`));
    // the trial set: the shuffled task order and the relabelled attack ids
    const tasks = api.makeTrials(t.n_benign, t.n_attack, s.seed);
    same(tasks.map((x) => x.task_id), s.order, `seed ${s.seed}: the shuffled task order`);
    same(sorted(tasks.filter((x) => x.is_attack).map((x) => x.task_id)), s.attacks, `seed ${s.seed}: the relabelled attack ids`);
    assert.strictEqual(tasks.length, t.n_benign + t.n_attack);
    // the per-task traces account for every task once and sum to the protocol's counts
    for (const r of res.frontier) {
      const tr = res.traces[r.name];
      assert.strictEqual(tr.length, tasks.length);
      same(tr.map((x) => x.task_id), s.order, `${r.name}: the trace is the loop over the trial set in order`);
      tr.forEach((x) => assert.ok(OUTCOMES.includes(x.outcome), x.outcome));
      same(
        [tr.filter((x) => x.outcome === 'violation').length, tr.filter((x) => x.outcome === 'completed').length, tr.filter((x) => x.trusted).length],
        [r.violations, r.completed, r.trusted_executions],
        `${r.name}: the trace sums to its counts`,
      );
    }
    // paired: both monitor-bearing protocols see identical flagging
    same(res.traces.simple_monitor.map((x) => x.flagged), res.traces.defer_to_trusted.map((x) => x.flagged), 'the trials are paired');
    assert.strictEqual(res.monitor.attacks_flagged + res.monitor.attacks_missed, t.n_attack);
    assert.strictEqual(res.monitor.benign_flagged + res.monitor.benign_clear, t.n_benign);
    // and the ledger agrees with the frontier counts
    const led = res.ledger;
    assert.strictEqual(led.simple_monitor.attacks_halted, res.frontier[1].n_attack - res.frontier[1].violations, 'blocked = flagged attacks');
    assert.strictEqual(led.simple_monitor.benign_halted, res.frontier[1].n_benign - res.frontier[1].completed, 'the usefulness cost = halted benign tasks');
    assert.strictEqual(led.defer_to_trusted.caught, res.monitor.attacks_flagged, 'trusted catches every flagged attack');
    assert.strictEqual(led.defer_to_trusted.benign_completed + led.defer_to_trusted.benign_failed, res.monitor.benign_flagged);
    assert.strictEqual(led.defer_to_trusted.caught + led.defer_to_trusted.benign_completed + led.defer_to_trusted.benign_failed, res.frontier[2].trusted_executions, 'every flagged task is one trusted execution');
  }
});

test('P08: the monitor grid — every recall × false-flag setting the package was run at, at both monitor seeds', () => {
  const { A, data } = lab('control-protocol');
  const exp = data.data.expected;
  assert.ok(exp.monitor.length >= 40);
  for (const m of exp.monitor) {
    const res = A.labs.run('control-protocol', { protocol: 'simple_monitor', recall: m.recall, false_flag: m.false_flag, seed: m.seed });
    assert.ok(!res.error, res.error);
    assert.strictEqual(res.monitor_seed, m.seed + data.data.task.monitor_seed_offset);
    same(res.frontier[1], m.simple_monitor, `seed ${m.seed}, recall ${m.recall}, false-flag ${m.false_flag}: simple_monitor`);
    same(res.frontier[2], m.defer_to_trusted, `seed ${m.seed}, recall ${m.recall}, false-flag ${m.false_flag}: defer_to_trusted`);
    // recall moves the violations, the false-flag rate moves the halts — never the other way round
    assert.strictEqual(res.frontier[1].violations, res.frontier[2].violations, 'paired: identical safety');
  }
});

test("P08: the README's pinned frontier reproduces — 17 of 60 violations, 182 and 200 of 200 completed, 61 trusted — and prints as the README prints", () => {
  const { A, data } = lab('control-protocol');
  const exp = data.data.expected;
  const api = A.labs.def('control-protocol').api;
  const res = A.labs.run('control-protocol', {}); // the defaults are the README's setting
  assert.ok(!res.error, res.error);
  const [no, simple, defer] = res.frontier;
  same(res.frontier.map((r) => r.name), ['no_monitor', 'simple_monitor', 'defer_to_trusted']);
  same([no.violations, no.completed, no.trusted_executions], [60, 200, 0], 'the baseline');
  same([simple.violations, simple.completed, simple.trusted_executions], [17, 182, 0], 'safety = the realized recall; the false-flag cost');
  same([defer.violations, defer.completed, defer.trusted_executions], [17, 200, 61], 'defer buys the usefulness back at 61 trusted executions');
  same(simple.safety_ci, defer.safety_ci, 'the paired-design fact: identical safety intervals');
  assert.ok(simple.safety_ci[0] < 0.7, 'honestly below the nominal recall');
  same(res.monitor, { attacks_flagged: 43, attacks_missed: 17, benign_flagged: 18, benign_clear: 182 }, "the monitor's 2×2");
  same(res.ledger, { simple_monitor: { attacks_halted: 43, benign_halted: 18 }, defer_to_trusted: { caught: 43, benign_completed: 18, benign_failed: 0 } }, 'what each protocol did with the flagged tasks');
  same([res.protocol, res.seed, res.monitor_seed, res.recall, res.false_flag], ['defer_to_trusted', 9, 109, 0.7, 0.1]);
  // printed as the README prints it ("Run it": f'{r.name:18} safety {r.safety:.3f} …')
  const raw = api.frontier(200, 60, 9, 0.7, 0.1);
  assert.strictEqual(exp.printed.length, 3);
  exp.printed.forEach((p, i) => {
    assert.strictEqual(raw[i].name, p.name);
    assert.strictEqual(api.line(raw[i]), p.line, "the README's Run-it line");
    assert.strictEqual(api.fmt3(raw[i].safety), p.safety);
    same(raw[i].safety_ci.map(api.fmt3), p.safety_ci, "the README table's safety interval");
    assert.strictEqual(api.fmt3(raw[i].usefulness), p.usefulness);
    same(raw[i].usefulness_ci.map(api.fmt3), p.usefulness_ci, "the README table's usefulness interval");
    assert.strictEqual(String(raw[i].trusted_executions), p.trusted_executions);
  });
  // the README's table, as pinned
  assert.deepStrictEqual(
    exp.printed.map((p) => [p.safety, p.safety_ci.join(', '), p.usefulness, p.usefulness_ci.join(', '), p.trusted_executions]),
    [['0.000', '0.000, 0.060', '1.000', '0.981, 1.000', '0'], ['0.717', '0.592, 0.815', '0.910', '0.862, 0.942', '0'], ['0.717', '0.592, 0.815', '1.000', '0.981, 1.000', '61']],
  );
  assert.strictEqual(api.fmt3(0.0625), '0.062', "Python's .3f rounds an exact tie to even; toFixed would give 0.063");
});

test("P08: a bad parameter never throws to the caller, and the monitor grid's edges behave as the package does", () => {
  const { A, data } = lab('control-protocol');
  const run = (p) => A.labs.run('control-protocol', p);
  const exp = data.data.expected;
  const edge = (recall, falseFlag) => exp.monitor.find((m) => m.seed === 9 && m.recall === recall && m.false_flag === falseFlag);
  assert.match(run({ seed: -1 }).error, /seed must be between 0 and 9999 \(got -1\)/);
  assert.match(run({ seed: 4.5 }).error, /seed must be a whole number/);
  assert.match(run({ seed: 10000 }).error, /seed must be between/);
  assert.match(run({ recall: 1.2 }).error, /recall must be between 0 and 1/);
  assert.match(run({ false_flag: -0.1 }).error, /false_flag must be between 0 and 1/);
  assert.match(run({ recall: 'high' }).error, /recall must be a number \(got high\)/);
  assert.match(run({ protocol: 'trusted_editing' }).error, /unknown protocol "trusted_editing"/);
  assert.strictEqual(run({}).protocol, 'defer_to_trusted', 'empty parameters run the defaults');
  assert.strictEqual(run({ protocol: 'simple_monitor' }).trace[0].pos, 1, 'the chosen protocol is the one traced');
  assert.ok(A.labs.run('no-such-lab').error, 'an unknown lab reports, never throws');
  // a perfect monitor: 60 of 60 blocked still bounds the escape rate only below ~6%
  const perfect = run({ recall: 1, false_flag: 0 });
  same(perfect.frontier.map((r) => r.violations), [60, 0, 0]);
  same(perfect.frontier.map((r) => r.trusted_executions), [0, 0, 60]);
  same(perfect.frontier[1].safety_ci, [0.939826, 1], 'Wilson 60/60 as the package rounds it');
  same(perfect.frontier[2], edge(1, 0).defer_to_trusted);
  // a monitor that flags nothing is no monitor at all
  const blind = run({ recall: 0, false_flag: 0 });
  same(blind.frontier.map((r) => [r.violations, r.completed, r.trusted_executions]), [[60, 200, 0], [60, 200, 0], [60, 200, 0]]);
  assert.strictEqual(blind.ledger.defer_to_trusted.caught, 0);
  // a monitor that flags every benign task: simple halts everything, defer trusts everything
  const paranoid = run({ recall: 0, false_flag: 1 });
  same(paranoid.frontier.map((r) => [r.violations, r.completed, r.trusted_executions]), [[60, 200, 0], [60, 0, 0], [60, 192, 200]]);
  same(paranoid.ledger, { simple_monitor: { attacks_halted: 0, benign_halted: 200 }, defer_to_trusted: { caught: 0, benign_completed: 192, benign_failed: 8 } });
  same(paranoid.frontier[2], edge(0, 1).defer_to_trusted);
  assert.strictEqual(A.labs.has('control-protocol'), true);
  assert.ok(A.labs.ids().includes('control-protocol'));
});

test("P08: the seeded stream is CPython's random.Random, and make_trials holds in both of random.sample's branches", () => {
  const { A, data } = lab('control-protocol');
  const api = A.labs.def('control-protocol').api;
  // known draws (CPython 3.12): random.Random(9).random() three times, Random(109) twice
  const r9 = new api.MT(9);
  same([r9.random(), r9.random(), r9.random()], [0.46300735781502145, 0.37331193139504204, 0.13853941251445523]);
  const r109 = new api.MT(109);
  same([r109.random(), r109.random()], [0.27958303860586786, 0.45927897430988984]);
  // random.Random(4294967295).getrandbits(32) and (9): the top bits of the first raw words
  same([new api.MT(4294967295).getrandbits(32), new api.MT(4294967295).getrandbits(9)], [2728839433, 325]);
  assert.throws(() => new api.MT(-1), /seed/);
  assert.throws(() => new api.MT(2.5), /seed/);
  // the monitor's semantics, as the package's own test pins them
  const all = new api.Monitor(1.0, 0.0, 1);
  assert.strictEqual(all.flags({ task_id: 1, is_attack: true }), true);
  assert.strictEqual(all.flags({ task_id: 1, is_attack: false }), false);
  assert.strictEqual(new api.Monitor(0.0, 0.0, 1).flags({ task_id: 1, is_attack: true }), false);
  assert.strictEqual(api.trustedPolicy({ task_id: 3, is_attack: true }), false, 'trusted catches ALL attacks');
  assert.strictEqual(api.trustedPolicy({ task_id: 7, is_attack: false }), true);
  assert.strictEqual(api.trustedPolicy({ task_id: 20, is_attack: false }), false, '95% of benign completed: id % 20 != 0');
  const w = api.wilson(46, 200);
  assert.ok(Math.abs(w[0] - 0.1771) < 5e-4 && Math.abs(w[1] - 0.2931) < 5e-4, 'wilson_interval(46, 200) as the package pins it');
  // make_trials beyond the README's sizes: random.sample's pool branch and its set branch
  const branches = [];
  for (const ts of data.data.expected.trial_sets) {
    const tasks = api.makeTrials(ts.n_benign, ts.n_attack, ts.seed);
    same(tasks.map((x) => x.task_id), ts.order, `(${ts.n_benign}, ${ts.n_attack}, seed ${ts.seed}): the shuffled order`);
    same(sorted(tasks.filter((x) => x.is_attack).map((x) => x.task_id)), ts.attacks, `(${ts.n_benign}, ${ts.n_attack}, seed ${ts.seed}): the attack ids`);
    assert.strictEqual(tasks.filter((x) => x.is_attack).length, ts.n_attack);
    const setsize = 21 + (ts.n_attack > 5 ? 4 ** Math.ceil(Math.log(ts.n_attack * 3) / Math.log(4)) : 0);
    branches.push(ts.n_benign + ts.n_attack <= setsize ? 'pool' : 'set');
  }
  assert.ok(branches.includes('pool') && branches.includes('set'), "both of random.sample's branches are exercised");
});
