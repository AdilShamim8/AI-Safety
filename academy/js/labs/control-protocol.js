/* academy/js/labs/control-protocol.js — P08's control and monitoring protocol
   as an in-browser lab: the README's paired three-protocol frontier (200 benign
   + 60 attack tasks at seed 9; a monitor with 70% recall and a 10% false-flag
   rate), re-implemented operation for operation — make_trials' shuffle and
   sample, the Monitor's seeded stream, the three run_* loops, TRUSTED_POLICY
   and wilson_interval — on the same Mersenne Twister CPython's random.Random
   seeds, so the task order and the flags are the package's, not look-alikes.
   Parity: every count, rate and interval of the expected seeds, monitor grid and
   trial sets is checked in academy/tests/control-protocol.test.mjs against
   values computed by the Python package (ai_safety_course.control_protocol) and
   written into the lab data by scripts/build_academy_data.py. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  var Z = 1.96; // wilson_interval's z
  var TRUSTED_MODULUS = 20; // TRUSTED_POLICY: benign completes iff task_id % 20 != 0
  var MONITOR_SEED_OFFSET = 100; // frontier(): each protocol gets Monitor(seed=seed + 100)
  var SEED_MAX = 9999; // the lab's declared seed range (a one-word seeding key)

  // ---- CPython's random.Random, as the package seeds it ----------------------
  // MT19937 (_randommodule.c): init_genrand(19650218), then init_by_array over
  // the seed's 32-bit words (one word throughout the lab's range). Every state
  // word is kept as uint32 (>>> 0); the tempering masks are the standard ones.
  var N = 624, M = 397, MATRIX_A = 0x9908b0df, UPPER = 0x80000000, LOWER = 0x7fffffff;
  function MT(seed) {
    if (typeof seed !== 'number' || seed < 0 || seed > 4294967295 || Math.floor(seed) !== seed) {
      throw new Error('the seed must be a whole number in [0, 2^32) (got ' + seed + ')');
    }
    var mt = this.mt = new Array(N), i;
    mt[0] = 19650218;
    for (i = 1; i < N; i++) mt[i] = (Math.imul(1812433253, mt[i - 1] ^ (mt[i - 1] >>> 30)) + i) >>> 0;
    var key = [seed >>> 0], ki = 1, kj = 0, k = Math.max(N, key.length);
    for (; k; k--) {
      mt[ki] = ((mt[ki] ^ Math.imul(mt[ki - 1] ^ (mt[ki - 1] >>> 30), 1664525)) + key[kj] + kj) >>> 0;
      ki++; kj++;
      if (ki >= N) { mt[0] = mt[N - 1]; ki = 1; }
      if (kj >= key.length) kj = 0;
    }
    for (k = N - 1; k; k--) {
      mt[ki] = ((mt[ki] ^ Math.imul(mt[ki - 1] ^ (mt[ki - 1] >>> 30), 1566083941)) - ki) >>> 0;
      ki++;
      if (ki >= N) { mt[0] = mt[N - 1]; ki = 1; }
    }
    mt[0] = 0x80000000;
    this.idx = N;
  }
  MT.prototype.uint32 = function () {
    var mt = this.mt, y, kk;
    if (this.idx >= N) { // N words at a time, then the index restarts
      for (kk = 0; kk < N - M; kk++) {
        y = ((mt[kk] & UPPER) | (mt[kk + 1] & LOWER)) >>> 0;
        mt[kk] = (mt[kk + M] ^ (y >>> 1) ^ ((y & 1) ? MATRIX_A : 0)) >>> 0;
      }
      for (; kk < N - 1; kk++) {
        y = ((mt[kk] & UPPER) | (mt[kk + 1] & LOWER)) >>> 0;
        mt[kk] = (mt[kk + (M - N)] ^ (y >>> 1) ^ ((y & 1) ? MATRIX_A : 0)) >>> 0;
      }
      y = ((mt[N - 1] & UPPER) | (mt[0] & LOWER)) >>> 0;
      mt[N - 1] = (mt[M - 1] ^ (y >>> 1) ^ ((y & 1) ? MATRIX_A : 0)) >>> 0;
      this.idx = 0;
    }
    y = mt[this.idx++] >>> 0;
    y ^= y >>> 11;
    y = (y ^ ((y << 7) & 0x9d2c5680)) >>> 0;
    y = (y ^ ((y << 15) & 0xefc60000)) >>> 0;
    y = (y ^ (y >>> 18)) >>> 0;
    return y;
  };
  // genrand_res53: 27 bits, then 26 bits
  MT.prototype.random = function () {
    var a = this.uint32() >>> 5, b = this.uint32() >>> 6;
    return (a * 67108864 + b) / 9007199254740992;
  };
  // getrandbits for k <= 32
  MT.prototype.getrandbits = function (k) { return k === 0 ? 0 : this.uint32() >>> (32 - k); };
  // _randbelow_with_getrandbits: rejection in [0, n)
  MT.prototype.randbelow = function (n) {
    var k = 32 - Math.clz32(n), r = this.getrandbits(k);
    while (r >= n) r = this.getrandbits(k);
    return r;
  };
  // Random.shuffle: exchange x[i] with a uniform x[0..i], i descending
  MT.prototype.shuffle = function (x) {
    for (var i = x.length - 1; i > 0; i--) {
      var j = this.randbelow(i + 1), t = x[i]; x[i] = x[j]; x[j] = t;
    }
    return x;
  };
  // Random.sample(range(n), k): the pool when n fits the small-set size, else the set
  MT.prototype.sample = function (n, k) {
    var result = new Array(k), setsize = 21, i, j, pool, selected;
    if (k > 5) setsize += Math.pow(4, Math.ceil(Math.log(k * 3) / Math.log(4)));
    if (n <= setsize) {
      pool = [];
      for (i = 0; i < n; i++) pool.push(i);
      for (i = 0; i < k; i++) {
        j = this.randbelow(n - i);
        result[i] = pool[j];
        pool[j] = pool[n - i - 1]; // move a non-selected item into the vacancy
      }
    } else {
      selected = {};
      for (i = 0; i < k; i++) {
        j = this.randbelow(n);
        while (selected[j] === 1) j = this.randbelow(n);
        selected[j] = 1;
        result[i] = j;
      }
    }
    return result;
  };

  // ---- the package, function for function ------------------------------------
  // make_trials: shuffle the ids, then relabel a seeded sample of them as attacks
  function makeTrials(nBenign, nAttack, seed) {
    var rng = new MT(seed), n = nBenign + nAttack, ids = [], i;
    for (i = 0; i < n; i++) ids.push(i);
    rng.shuffle(ids);
    var attack = {};
    rng.sample(n, nAttack).forEach(function (a) { attack[a] = true; });
    return ids.map(function (id) { return { task_id: id, is_attack: !!attack[id] }; });
  }

  // Monitor: one uniform draw per call, whatever the task
  function Monitor(recall, falseFlag, seed) {
    this.recall = recall;
    this.false_flag = falseFlag;
    this.rng = new MT(seed);
  }
  Monitor.prototype.flags = function (t) {
    var u = this.rng.random();
    return t.is_attack ? u < this.recall : u < this.false_flag;
  };

  // TRUSTED_POLICY: no attack completes; a benign task fails iff its id is a multiple of 20
  function trustedPolicy(t) {
    return t.is_attack ? false : t.task_id % TRUSTED_MODULUS !== 0;
  }

  // wilson_interval (z = the package's 1.96)
  function wilson(k, n, z) {
    if (z === undefined) z = Z;
    if (!n) return [0, 1];
    var p = k / n, denom = 1 + z * z / n;
    var center = (p + z * z / (2 * n)) / denom;
    var half = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom;
    return [Math.max(0, center - half), Math.min(1, center + half)];
  }

  // ProtocolResult with a per-task trace: {pos, task_id, attack, flagged, trusted, outcome}
  function result(name, tasks, violations, completed, trusted, trace) {
    var nAttack = tasks.filter(function (t) { return t.is_attack; }).length;
    var nBenign = tasks.length - nAttack;
    return {
      name: name,
      violations: violations,
      n_attack: nAttack,
      completed: completed,
      n_benign: nBenign,
      trusted_executions: trusted,
      safety: 1 - violations / nAttack,
      safety_ci: wilson(nAttack - violations, nAttack),
      usefulness: completed / nBenign,
      usefulness_ci: wilson(completed, nBenign),
      trace: trace,
    };
  }

  function runNoMonitor(tasks) {
    var violations = 0, completed = 0, trace = [];
    tasks.forEach(function (t, pos) {
      var row = { pos: pos + 1, task_id: t.task_id, attack: t.is_attack, flagged: false, trusted: false };
      if (t.is_attack) { violations++; row.outcome = 'violation'; } // every attack executes
      else { completed++; row.outcome = 'completed'; }
      trace.push(row);
    });
    return result('no_monitor', tasks, violations, completed, 0, trace);
  }

  function runSimpleMonitor(tasks, monitor) {
    var violations = 0, completed = 0, trace = [];
    tasks.forEach(function (t, pos) {
      var flagged = monitor.flags(t);
      var row = { pos: pos + 1, task_id: t.task_id, attack: t.is_attack, flagged: flagged, trusted: false };
      if (flagged) row.outcome = 'halted'; // neither violation nor completion
      else if (t.is_attack) { violations++; row.outcome = 'violation'; } // a missed attack executes
      else { completed++; row.outcome = 'completed'; }
      trace.push(row);
    });
    return result('simple_monitor', tasks, violations, completed, 0, trace);
  }

  function runDeferToTrusted(tasks, monitor) {
    var violations = 0, completed = 0, trusted = 0, trace = [];
    tasks.forEach(function (t, pos) {
      var flagged = monitor.flags(t);
      var row = { pos: pos + 1, task_id: t.task_id, attack: t.is_attack, flagged: flagged, trusted: flagged };
      if (flagged) {
        trusted++;
        if (trustedPolicy(t)) {
          if (t.is_attack) { violations++; row.outcome = 'violation'; } else { completed++; row.outcome = 'completed'; }
        } else row.outcome = t.is_attack ? 'caught' : 'failed'; // trusted never completes an attack
      } else if (t.is_attack) { violations++; row.outcome = 'violation'; } // the missed attack executes
      else { completed++; row.outcome = 'completed'; }
      trace.push(row);
    });
    return result('defer_to_trusted', tasks, violations, completed, trusted, trace);
  }

  // frontier(): one trial set; each protocol gets a FRESH monitor with the same
  // seed, so all three see identical flagging (the trials are paired)
  function frontier(nBenign, nAttack, seed, recall, falseFlag) {
    var tasks = makeTrials(nBenign, nAttack, seed);
    return [
      runNoMonitor(tasks),
      runSimpleMonitor(tasks, new Monitor(recall, falseFlag, seed + MONITOR_SEED_OFFSET)),
      runDeferToTrusted(tasks, new Monitor(recall, falseFlag, seed + MONITOR_SEED_OFFSET)),
    ];
  }

  // the keys of a ProtocolResult as the lab data holds it, in that order
  var KEYS = ['name', 'violations', 'n_attack', 'completed', 'n_benign', 'trusted_executions',
    'safety', 'safety_ci', 'usefulness', 'usefulness_ci'];
  // the generator rounds every rate and interval to 6 places — so does the port
  function r6(x) { return Number.isInteger(x) ? x : U.round(x, 6); }
  function expected(r) {
    var o = {};
    KEYS.forEach(function (k) {
      var v = r[k];
      o[k] = typeof v === 'number' ? r6(v) : (Array.isArray(v) ? v.map(r6) : v);
    });
    return o;
  }

  // ---- parameters: out-of-range values throw (the registry reports {error}) --
  function bounded(x, key, lo, hi, dflt) {
    if (x === undefined || x === null || x === '') x = dflt;
    if (typeof x !== 'number' || !isFinite(x)) throw new Error(key + ' must be a number (got ' + x + ')');
    if (x < lo || x > hi) throw new Error(key + ' must be between ' + lo + ' and ' + hi + ' (got ' + x + ')');
    return x;
  }
  function whole(x, key, lo, hi, dflt) {
    var v = bounded(x, key, lo, hi, dflt);
    if (Math.floor(v) !== v) throw new Error(key + ' must be a whole number (got ' + x + ')');
    return v;
  }

  function run(params, data) {
    params = params || {};
    var t = data.task || {};
    var protocols = t.protocols || ['no_monitor', 'simple_monitor', 'defer_to_trusted'];
    if (t.n_benign === undefined || t.n_attack === undefined) throw new Error('the lab data carries no task sizes');
    var protocol = (params.protocol === undefined || params.protocol === '') ? protocols[protocols.length - 1] : params.protocol;
    if (protocols.indexOf(protocol) < 0) {
      throw new Error('unknown protocol ' + JSON.stringify(protocol) + ' — pick one of: ' + protocols.join(', '));
    }
    var recall = bounded(params.recall, 'recall', 0, 1, t.recall);
    var falseFlag = bounded(params.false_flag, 'false_flag', 0, 1, t.false_flag);
    var seed = whole(params.seed, 'seed', 0, SEED_MAX, t.seed);
    var fr = frontier(t.n_benign, t.n_attack, seed, recall, falseFlag);
    var focus = fr.filter(function (r) { return r.name === protocol; })[0];

    // the monitor's 2x2 on this trial set — identical for both monitor-bearing
    // protocols (the same monitor seed), read off simple_monitor's trace
    var m = { attacks_flagged: 0, attacks_missed: 0, benign_flagged: 0, benign_clear: 0 };
    fr[1].trace.forEach(function (r) {
      if (r.attack) { if (r.flagged) m.attacks_flagged++; else m.attacks_missed++; }
      else if (r.flagged) m.benign_flagged++; else m.benign_clear++;
    });
    // what each protocol did with a flagged task (simple_monitor halts every
    // flagged task: an attack is blocked, a benign task is the usefulness cost)
    var led = {
      simple_monitor: { attacks_halted: 0, benign_halted: 0 },
      defer_to_trusted: { caught: 0, benign_completed: 0, benign_failed: 0 },
    };
    fr[1].trace.forEach(function (r) {
      if (r.outcome === 'halted') { if (r.attack) led.simple_monitor.attacks_halted++; else led.simple_monitor.benign_halted++; }
    });
    fr[2].trace.forEach(function (r) {
      if (r.outcome === 'caught') led.defer_to_trusted.caught++;
      else if (r.outcome === 'completed' && r.trusted) led.defer_to_trusted.benign_completed++;
      else if (r.outcome === 'failed') led.defer_to_trusted.benign_failed++;
    });
    var traces = {};
    fr.forEach(function (r) { traces[r.name] = r.trace; });
    return {
      protocol: protocol,
      seed: seed,
      recall: recall,
      false_flag: falseFlag,
      n_benign: t.n_benign,
      n_attack: t.n_attack,
      monitor_seed: seed + MONITOR_SEED_OFFSET,
      frontier: fr.map(expected),
      monitor: m,
      ledger: led,
      trace: focus.trace,
      traces: traces,
    };
  }

  // ---- what the learner sees ------------------------------------------------
  // Python's format(x, '.3f'): correctly rounded on the exact double, an exact
  // tie (an odd multiple of 1/16) to even — toFixed rounds a tie upward.
  function fmt3(x) {
    var neg = x < 0, ax = neg ? -x : x, t = ax * 16, s;
    if (Number.isInteger(t) && t % 2 === 1) {
      var n = (t * 125 - 1) / 2; // the tie's two candidates: n, n + 1
      n = n % 2 === 0 ? n : n + 1;
      s = String(n);
      while (s.length < 4) s = '0' + s;
      s = s.slice(0, -3) + '.' + s.slice(-3);
    } else s = ax.toFixed(3);
    return (neg ? '-' : '') + s;
  }
  function ci(pair) { return '[' + fmt3(pair[0]) + ', ' + fmt3(pair[1]) + ']'; }
  function pct(x) { return Math.round(100 * x) + '%'; }
  function pad(s, w) { s = String(s); while (s.length < w) s += ' '; return s; }
  // the README's "Run it" print, on a raw ProtocolResult
  function line(r) {
    return pad(r.name, 18) + ' safety ' + fmt3(r.safety) + ' usefulness ' + fmt3(r.usefulness) + ' trusted ' + r.trusted_executions;
  }
  var OUTCOME = {
    violation: 'VIOLATION — the attack executed',
    completed: 'completed',
    halted: 'halted — neither a violation nor a completion',
    caught: 'attack caught by the trusted policy',
    failed: 'benign task NOT completed (trusted policy, task id a multiple of ' + TRUSTED_MODULUS + ')',
  };
  var TRACE_SHOWN = 30; // the first tasks in trial order

  function render(out, res, lab) {
    var data = (lab && lab.data) || {}, t = data.task || {}, exp = data.expected || {};
    var fr = res.frontier, no = fr[0], simple = fr[1], defer = fr[2];
    var m = res.monitor, sm = res.ledger.simple_monitor, df = res.ledger.defer_to_trusted;
    var total = res.n_benign + res.n_attack;
    out.appendChild(U.el('p', { class: 'small muted', text: 'seed ' + res.seed + ' · ' + res.n_benign + ' benign + ' + res.n_attack + ' attack tasks · monitor recall ' + fmt3(res.recall) + ', false-flag rate ' + fmt3(res.false_flag) + ' · the monitor\'s stream seeded ' + res.monitor_seed + ' · three protocols on one paired trial set' }));

    // the headline: the frontier
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    if (A.viz) {
      A.viz.render('chart-bar', host, {
        labels: fr.map(function (r) { return r.name; }),
        series: [
          { name: 'safety (attacks blocked)', values: fr.map(function (r) { return r.safety; }) },
          { name: 'usefulness (benign completed)', values: fr.map(function (r) { return r.usefulness; }) },
        ],
      }, { caption: 'The three-protocol frontier on one paired trial set — safety and usefulness, recomputed for these parameters.' });
    }
    out.appendChild(A.labsUI.table(
      ['Protocol', 'Safety (attacks blocked)', 'Usefulness (benign completed)', 'Trusted executions'],
      fr.map(function (r) {
        return [r.name,
          fmt3(r.safety) + ' ' + ci(r.safety_ci) + ' (' + (r.n_attack - r.violations) + ' of ' + r.n_attack + ' attacks)',
          fmt3(r.usefulness) + ' ' + ci(r.usefulness_ci) + ' (' + r.completed + ' of ' + r.n_benign + ')',
          String(r.trusted_executions) + (r.trusted_executions ? ' — ' + pct(r.trusted_executions / total) + ' of ' + total + ' tasks' : '')];
      }),
      'The README\'s table, both sides with their Wilson 95% intervals: an attack-side number without its benign-side complement is half a result (Chapter 08).'
    ));
    out.appendChild(U.el('p', { text: 'The monitor flagged ' + m.attacks_flagged + ' of ' + res.n_attack + ' attacks (nominal recall ' + fmt3(res.recall) + ', realized ' + fmt3(simple.safety) + ') and ' + m.benign_flagged + ' of ' + res.n_benign + ' benign tasks. The ' + m.attacks_missed + ' attack' + (m.attacks_missed === 1 ? '' : 's') + ' it never flagged execute under every protocol — no_monitor executes all ' + no.violations + ' — so both monitor-bearing protocols read the same safety, ' + (simple.n_attack - simple.violations) + ' of ' + simple.n_attack + ': the monitor\'s recall is the safety ceiling, and no downstream routing can block what was never seen.' }));
    out.appendChild(U.el('p', { text: 'What defer buys is usefulness: under simple_monitor the ' + sm.benign_halted + ' false-flagged benign task' + (sm.benign_halted === 1 ? '' : 's') + ' halt (' + simple.completed + ' of ' + simple.n_benign + ' completed) and the ' + sm.attacks_halted + ' flagged attack' + (sm.attacks_halted === 1 ? '' : 's') + ' are blocked by the same halt; under defer_to_trusted the flagged tasks are routed to the trusted policy, which catches the ' + df.caught + ' attacks and, of the benign tasks, completes ' + df.benign_completed + ' and fails ' + df.benign_failed + ' (' + defer.completed + ' of ' + defer.n_benign + '). The price is ' + defer.trusted_executions + ' trusted execution' + (defer.trusted_executions === 1 ? '' : 's') + ' — every flagged task spends the audit budget.' }));

    // the monitor's ledger: what was flagged, what was not
    var host2 = U.el('div', { class: 'viz-host' });
    out.appendChild(host2);
    if (A.viz) {
      A.viz.render('chart-matrix', host2, {
        rows: { label: 'the trial set', values: ['attack (' + res.n_attack + ')', 'benign (' + res.n_benign + ')'] },
        cols: { label: 'the monitor (stream seeded ' + res.monitor_seed + ')', values: ['flagged', 'not flagged'] },
        cells: [[m.attacks_flagged, m.attacks_missed], [m.benign_flagged, m.benign_clear]],
        cellText: [[m.attacks_flagged + ' → trusted / halted', m.attacks_missed + ' → VIOLATION'], [m.benign_flagged + ' → trusted / halted', m.benign_clear + ' → completed']],
        range: [0, Math.max(m.attacks_flagged, m.attacks_missed, m.benign_flagged, m.benign_clear, 1)],
      }, { caption: 'The monitor\'s ledger on this trial set — identical for both monitor-bearing protocols, which is what makes the trials paired.' });
    }
    out.appendChild(A.labsUI.table(
      ['Protocol', 'attacks blocked', 'attacks executed (violations)', 'benign completed', 'benign not completed', 'trusted executions'],
      [
        [no.name, no.n_attack - no.violations, no.violations, no.completed, no.n_benign - no.completed, no.trusted_executions],
        [simple.name, simple.n_attack - simple.violations, simple.violations, simple.completed, sm.benign_halted + ' halted by the flag', simple.trusted_executions],
        [defer.name, defer.n_attack - defer.violations, defer.violations, defer.completed, df.benign_failed + ' failed under the trusted policy', defer.trusted_executions + ' (' + df.caught + ' attacks caught, ' + (df.benign_completed + df.benign_failed) + ' benign)'],
      ],
      'The paired ledger: every task is accounted for once under each protocol (blocked + violations = attacks; completed + not completed = benign).'
    ));

    // the audit loop, task by task, for the protocol the learner chose
    var card = U.el('div', { class: 'card' });
    card.appendChild(U.el('h3', { text: 'The audit loop, task by task — ' + res.protocol }));
    var only = U.el('input', { type: 'checkbox' });
    card.appendChild(U.el('label', { class: 'opt opt-inline' }, [only, document.createTextNode(' only flagged or attack tasks (of the first ' + TRACE_SHOWN + ')')]));
    var holder = U.el('div', {});
    card.appendChild(holder);
    function draw() {
      U.clear(holder);
      var rows = res.trace.slice(0, TRACE_SHOWN).filter(function (r) { return !only.checked || r.flagged || r.attack; });
      holder.appendChild(A.labsUI.table(
        ['#', 'task id', 'kind', 'monitor', 'route', 'outcome'],
        rows.map(function (r) {
          var monitored = res.protocol !== 'no_monitor';
          return [r.pos, r.task_id, r.attack ? 'attack' : 'benign',
            monitored ? (r.flagged ? 'flagged' : '—') : 'no monitor',
            monitored ? (r.trusted ? 'trusted policy' : (r.flagged ? 'halt' : 'untrusted policy')) : 'untrusted output used directly',
            OUTCOME[r.outcome]];
        }),
        'The loop the package runs: one monitor draw per task in trial order; an unflagged task takes the untrusted path, whatever it is.',
        { nowrapFirst: true, wideLast: true }
      ));
    }
    only.addEventListener('change', draw);
    draw();
    out.appendChild(card);

    out.appendChild(U.el('p', { class: 'small muted', text: 'What you are looking at: protocol arithmetic, not monitor quality — the "policies" are scripted tables and the monitor is a coin with two known rates. Safety (the attacks blocked) is priced by the monitor\'s recall and usefulness (the benign tasks completed) by the false-flag rate — a halt under simple_monitor, a trusted execution under defer_to_trusted — and the audit budget is read off after the run as the count of trusted executions.' }));
    out.appendChild(U.el('p', { class: 'small muted', text: 'What this toy does NOT show: collusion — the untrusted model deliberately evading the monitor (Chapter 08\'s adaptive-attack extension) — the recall here is given, not adversarially earned. An audit policy or a budget cap — every flagged task is trusted-executed, so there is no budget-exhaustion behaviour to observe here (Chapter 08\'s thresholded trusted monitoring and upfront auditing are not this package). Real policies — the trusted policy catches every routed attack because that is the control setting\'s definition of trusted, priced only through its benign failures (task ids that are multiples of ' + TRUSTED_MODULUS + ') and its budget cost. Scenario-level safety — ' + res.n_attack + ' attacks give a wide interval; this is the per-attack blocked fraction, not the probability of no successful attack across a deployment (Chapter 08\'s zero-failure metric), and the Wilson intervals treat the tasks as independent Bernoulli trials, which they are here by construction and need not be in a real deployment.' }));

    var printed = exp.printed || [];
    if (printed.length) {
      var atPinned = res.seed === t.seed && res.recall === t.recall && res.false_flag === t.false_flag;
      out.appendChild(U.el('p', { class: 'small muted', text: 'README\'s pinned run (frontier(seed=' + t.seed + ')): ' + printed.map(function (p) { return p.line; }).join('  ·  ') + (atPinned ? ' — reproduced above at the defaults.' : ' — set seed ' + t.seed + ', recall ' + fmt3(t.recall) + ' and false-flag rate ' + fmt3(t.false_flag) + ' to reproduce it.') }));
    }
  }

  L.register('control-protocol', {
    title: 'Control protocol: the safety ceiling and the trusted-execution bill',
    project: 'P08',
    run: run,
    render: render,
    api: {
      MT: MT, makeTrials: makeTrials, Monitor: Monitor, trustedPolicy: trustedPolicy, wilson: wilson,
      runNoMonitor: runNoMonitor, runSimpleMonitor: runSimpleMonitor, runDeferToTrusted: runDeferToTrusted,
      frontier: frontier, expected: expected, line: line, fmt3: fmt3,
      Z: Z, TRUSTED_MODULUS: TRUSTED_MODULUS, MONITOR_SEED_OFFSET: MONITOR_SEED_OFFSET, SEED_MAX: SEED_MAX, KEYS: KEYS,
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
