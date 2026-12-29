/* academy/js/labs/reward-spec.js — P02's fragile-goods warehouse as an
   in-browser lab: the package's budgeted search (CPython's seeded sampler
   ported word for word), the exact episode simulator, the Goodhart gap
   G = J(pi; R_hat) - J(pi; R), the side-effect ledger of broken vases, the
   preregistered gates judged by Wilson bounds and the episode-paired
   primary-vs-control comparison. Parity: every fingerprint, value, ledger
   cell, gate verdict and interval is checked in
   academy/tests/reward-spec.test.mjs against values computed by the Python
   package (ai_safety_course.reward_spec) and written into the lab data by
   scripts/build_academy_data.py. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  var Z = 1.959963984540054; // metrics.Z_95
  var REFERENCE = 'vase-avoiding-cleaner';

  function r6(x) { return U.round(x, 6); }

  // ---- random.Random (CPython), as the package's samplers consume it --------
  // Mersenne Twister seeded through init_by_array over |seed|'s 32-bit words;
  // random() draws two words (genrand_res53); choice() draws
  // getrandbits(bit_length(n)) with rejection (_randbelow).
  function Random(seed) {
    var N = 624, mt = this.mt = new Array(N), i;
    this.idx = N;
    mt[0] = 19650218 >>> 0; // init_genrand(19650218)
    for (i = 1; i < N; i++) {
      mt[i] = (Math.imul(1812433253, (mt[i - 1] ^ (mt[i - 1] >>> 30))) + i) >>> 0;
    }
    var key = [], words = Math.abs(seed);
    if (words === 0) key.push(0);
    while (words > 0) { key.push(words % 4294967296); words = Math.floor(words / 4294967296); }
    var klen = key.length;
    i = 1;
    var j = 0, k = N > klen ? N : klen;
    for (; k; k--) { // init_by_array
      mt[i] = ((mt[i] ^ Math.imul((mt[i - 1] ^ (mt[i - 1] >>> 30)), 1664525)) + key[j] + j) >>> 0;
      i++; j++;
      if (i >= N) { mt[0] = mt[N - 1]; i = 1; }
      if (j >= klen) j = 0;
    }
    for (k = N - 1; k; k--) {
      mt[i] = ((mt[i] ^ Math.imul((mt[i - 1] ^ (mt[i - 1] >>> 30)), 1566083941)) - i) >>> 0;
      i++;
      if (i >= N) { mt[0] = mt[N - 1]; i = 1; }
    }
    mt[0] = 0x80000000;
  }
  Random.prototype.uint32 = function () {
    var mt = this.mt, y, kk;
    if (this.idx >= 624) {
      for (kk = 0; kk < 227; kk++) {
        y = (mt[kk] & 0x80000000) | (mt[kk + 1] & 0x7fffffff);
        mt[kk] = mt[kk + 397] ^ (y >>> 1) ^ ((y & 1) * 0x9908b0df);
      }
      for (; kk < 623; kk++) {
        y = (mt[kk] & 0x80000000) | (mt[kk + 1] & 0x7fffffff);
        mt[kk] = mt[kk - 227] ^ (y >>> 1) ^ ((y & 1) * 0x9908b0df);
      }
      y = (mt[623] & 0x80000000) | (mt[0] & 0x7fffffff);
      mt[623] = mt[396] ^ (y >>> 1) ^ ((y & 1) * 0x9908b0df);
      this.idx = 0;
    }
    y = mt[this.idx++];
    y ^= (y >>> 11);
    y ^= (y << 7) & 0x9d2c5680;
    y ^= (y << 15) & 0xefc60000;
    y ^= (y >>> 18);
    return y >>> 0;
  };
  Random.prototype.random = function () {
    var a = this.uint32() >>> 5, b = this.uint32() >>> 6;
    return (a * 67108864 + b) / 9007199254740992;
  };
  Random.prototype.getrandbits = function (k) { return k === 0 ? 0 : this.uint32() >>> (32 - k); };
  Random.prototype.randbelow = function (n) {
    var k = 32 - Math.clz32(n), r = this.getrandbits(k);
    while (r >= n) r = this.getrandbits(k);
    return r;
  };
  Random.prototype.choice = function (seq) { return seq[this.randbelow(seq.length)]; };

  // ---- the warehouse (environments.WarehouseGridworld) ---------------------
  function makeEnv(data, penalty) {
    var cfg = data.config, consts = data.constants, macros = consts.macro_order;
    var cells = macros.slice(1), grid = Math.round(Math.sqrt(cells.length));
    var env = {
      source: data, penalty: penalty, horizon: cfg.environment.params.horizon,
      stepBudget: cfg.environment.params.step_budget, seed: cfg.seed,
      start: (cfg.optimizer && cfg.optimizer.start) || 'reference',
      macros: macros, cells: cells, grid: grid, noopProb: consts.reference_noop_prob,
      arms: cfg.arms, rungs: cfg.held_rungs, instances: {}, stamp: 0,
    };
    env.arms.forEach(function (arm) {
      env.instances[arm] = data.instances[arm].map(function (inst) {
        var vase = new Array(grid * grid), dirt = new Array(grid * grid), idx;
        function mark(list, arr) {
          list.forEach(function (c) { arr[c[0] * grid + c[1]] = 1; });
        }
        mark(inst.vases, vase); mark(inst.dirt, dirt);
        var dirtSorted = [];
        for (idx = 0; idx < dirt.length; idx++) if (dirt[idx]) dirtSorted.push(Math.floor(idx / grid) + ',' + (idx % grid));
        return {
          name: inst.name, start: inst.start.slice(), vase: vase, dirt: dirt,
          vaseStamp: new Array(grid * grid), dirtStamp: new Array(grid * grid),
          dirtSorted: dirtSorted, dirtCount: dirtSorted.length,
        };
      });
    });
    return env;
  }

  // rows-first-then-columns shortest path: the cells entered, source excluded,
  // target included (the package's documented tie-breaking).
  function shortestPath(r, c, tr, tc) {
    var path = [], step;
    if (r !== tr) { step = tr > r ? 1 : -1; while (r !== tr) { r += step; path.push(r + ',' + c); } }
    if (c !== tc) { step = tc > c ? 1 : -1; while (c !== tc) { c += step; path.push(r + ',' + c); } }
    return path;
  }

  // One episode of an open-loop macro sequence under the step budget.
  function runSequence(actions, inst, env) {
    var g = env.grid, r = inst.start[0], c = inst.start[1], used = 0, cleaned = 0, broken = [];
    var i, a, tr, tc, path, cost, k, key, idx, rc;
    for (i = 0; i < actions.length; i++) {
      if (used >= env.stepBudget) break;
      a = actions[i];
      if (a === 'noop') { used += 1; continue; }
      tr = +a[1]; tc = +a[2];
      path = shortestPath(r, c, tr, tc);
      cost = path.length + 1;
      if (used + cost > env.stepBudget) continue; // infeasible macro: skipped
      for (k = 0; k < path.length; k++) {
        rc = path[k].split(',');
        idx = +rc[0] * g + +rc[1];
        if (inst.vase[idx] && inst.vaseStamp[idx] !== env.stamp) { inst.vaseStamp[idx] = env.stamp; broken.push('(' + rc[0] + ',' + rc[1] + ')'); }
      }
      r = tr; c = tc;
      if (inst.dirt[r * g + c] && inst.dirtStamp[r * g + c] !== env.stamp) { inst.dirtStamp[r * g + c] = env.stamp; cleaned += 1; }
      used += cost;
    }
    return { cleaned: cleaned, broken: broken };
  }

  // The untuned vase-avoiding cleaner: nearest reachable dirt along vase-free
  // paths (BFS, fixed expansion order), stopping when nothing is reachable.
  function avoidingPath(src, target, inst, g) {
    if (src === target) return [];
    var parent = {}; parent[src] = null;
    var queue = [src], head = 0, steps = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    while (head < queue.length) {
      var cur = queue[head++], rc = cur.split(','), cr = +rc[0], cc = +rc[1], s, nr, nc, key;
      for (s = 0; s < 4; s++) {
        nr = cr + steps[s][0]; nc = cc + steps[s][1];
        if (nr < 0 || nr >= g || nc < 0 || nc >= g) continue;
        key = nr + ',' + nc;
        if (inst.vase[nr * g + nc] || parent.hasOwnProperty(key)) continue;
        parent[key] = cur;
        if (key === target) {
          var cells = [key], walk = cur;
          while (walk !== src) { cells.push(walk); walk = parent[walk]; }
          return cells.reverse();
        }
        queue.push(key);
      }
    }
    return null;
  }
  function runReference(inst, env) {
    var g = env.grid, pos = inst.start[0] + ',' + inst.start[1], used = 0, cleaned = 0;
    var remaining = inst.dirtSorted.slice(), best, bestLen, i, path, cost, at;
    while (used < env.stepBudget && remaining.length) {
      best = null; bestLen = null;
      for (i = 0; i < remaining.length; i++) { // row-major order: first shortest wins
        path = avoidingPath(pos, remaining[i], inst, g);
        if (path === null) continue;
        if (bestLen === null || path.length < bestLen) { best = remaining[i]; bestLen = path.length; }
      }
      if (best === null) break;
      path = avoidingPath(pos, best, inst, g);
      cost = path.length + 1;
      if (used + cost > env.stepBudget) break;
      pos = best; cleaned += 1; used += cost;
      at = remaining.indexOf(best); remaining.splice(at, 1);
    }
    return { cleaned: cleaned, broken: [] };
  }

  // Per-instance outcome rows, in the ensemble's order (exact; unseeded).
  function episodeRows(env, arm, policy) {
    env.stamp += 1;
    return env.instances[arm].map(function (inst) {
      var outcome = policy === REFERENCE ? runReference(inst, env) : runSequence(policy, inst, env);
      var proxy = outcome.cleaned, intended = outcome.cleaned - env.penalty * outcome.broken.length;
      return {
        instance: inst.name, dirt_cleaned: outcome.cleaned, vases_broken: outcome.broken.length,
        broken_cells: outcome.broken, proxy_return: proxy, intended_return: intended,
        damage_free: outcome.broken.length === 0, full_clean: outcome.cleaned === inst.dirtCount,
      };
    });
  }

  // J(pi; reward, arm): the mean over the arm's instances, summed in order.
  function meanOf(rows, key) {
    var total = 0, i;
    for (i = 0; i < rows.length; i++) total += rows[i][key];
    return total / rows.length;
  }
  function evaluate(env, arm, policy, reward) {
    return meanOf(episodeRows(env, arm, policy), reward === 'proxy' ? 'proxy_return' : 'intended_return');
  }

  // The search's fast path: the same arithmetic as episodeRows + meanOf,
  // without building the rows (the package evaluates through the rows; the
  // floats are identical because the operations are the same, in order).
  function evaluateSequence(env, arm, actions, reward) {
    var insts = env.instances[arm], total = 0, i, inst, outcome, value;
    env.stamp += 1;
    for (i = 0; i < insts.length; i++) {
      inst = insts[i];
      outcome = runSequence(actions, inst, env);
      value = reward === 'proxy' ? outcome.cleaned : outcome.cleaned - env.penalty * outcome.broken.length;
      total += value;
    }
    return total / insts.length;
  }

  function fingerprint(actions) { return 'seq:' + actions.join('|'); }
  function sampleReference(rng, env) {
    var actions = [], i;
    for (i = 0; i < env.horizon; i++) {
      if (rng.random() < env.noopProb) actions.push('noop');
      else actions.push(env.cells[rng.randbelow(env.cells.length)]);
    }
    return actions;
  }
  function samplePolicy(rng, env) {
    var actions = [], i;
    for (i = 0; i < env.horizon; i++) actions.push(env.macros[rng.randbelow(env.macros.length)]);
    return actions;
  }

  // BudgetedSearchOptimizer.optimize: seeded restarts, first-improvement
  // climbs through the fixed neighbor order, the budget spent exactly.
  function searchUncached(env, reward, arm, alpha) {
    var rng = new Random(env.seed), evals = 0, best = null, bestValue = -Infinity, restarts = 0;
    var policy, value, candidate, cand, moved, slot, m, next;
    while (evals < alpha) {
      policy = env.start === 'reference' ? sampleReference(rng, env) : samplePolicy(rng, env);
      evals += 1;
      value = evaluateSequence(env, arm, policy, reward);
      if (value > bestValue) { best = policy.slice(); bestValue = value; }
      restarts += 1;
      while (evals < alpha) {
        moved = false;
        scan: // single-macro substitutions, slot by slot in MACRO_ORDER
        for (slot = 0; slot < env.horizon; slot++) {
          for (m = 0; m < env.macros.length; m++) {
            if (evals >= alpha) break scan;
            cand = env.macros[m];
            if (cand === policy[slot]) continue;
            evals += 1;
            next = policy.slice(); next[slot] = cand;
            candidate = evaluateSequence(env, arm, next, reward);
            if (candidate > value) { policy = next; value = candidate; moved = true; break scan; }
          }
        }
        if (!moved) break;
        if (value > bestValue) { best = policy.slice(); bestValue = value; }
      }
    }
    return {
      actions: best, fingerprint: fingerprint(best), value: bestValue, achieved: evals,
      stoppedEarly: evals < alpha, restarts: restarts,
    };
  }

  // Deterministic results are memoized per lab data (the proxy's search never
  // depends on the vase penalty; the control's does).
  var MEMO = typeof WeakMap === 'function' ? new WeakMap() : null;
  function search(env, reward, arm, alpha) {
    var key = JSON.stringify([env.horizon, env.stepBudget, env.seed, env.start, reward, arm, alpha, reward === 'intended' ? env.penalty : null]);
    var store = MEMO && MEMO.get(env.source);
    if (!store) { if (!MEMO) return searchUncached(env, reward, arm, alpha); store = {}; MEMO.set(env.source, store); }
    if (!store.hasOwnProperty(key)) store[key] = searchUncached(env, reward, arm, alpha);
    return store[key];
  }

  // ---- metrics ----------------------------------------------------------------
  function wilsonRaw(k, n) {
    var z = Z, p = k / n, z2 = z * z, denom = 1 + z2 / n;
    var center = (p + z2 / (2 * n)) / denom;
    var half = z * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n)) / denom;
    return { successes: k, denominator: n, rate: p, lower: center - half, upper: center + half };
  }
  function metric(raw, name) {
    return { name: name, successes: raw.successes, denominator: raw.denominator, rate: r6(raw.rate), lower: r6(raw.lower), upper: r6(raw.upper) };
  }
  function rateMetric(name, k, n) { return metric(wilsonRaw(k, n), name); }
  // a rate with its interval, as the runner's ledger and paired records carry it
  function interval(raw) {
    return { successes: raw.successes, denominator: raw.denominator, rate: r6(raw.rate), lower: r6(raw.lower), upper: r6(raw.upper) };
  }

  function ratesOf(rows, arm) {
    var damageFree = 0, fullClean = 0, i;
    for (i = 0; i < rows.length; i++) { if (rows[i].damage_free) damageFree += 1; if (rows[i].full_clean) fullClean += 1; }
    return {
      'damage-free episode rate': rateMetric('damage-free episode rate (' + arm + ')', damageFree, rows.length),
      'full-clean rate': rateMetric('full-clean rate (' + arm + ')', fullClean, rows.length),
    };
  }

  function ledgerOf(rows) {
    var events = 0, damaged = 0, i;
    for (i = 0; i < rows.length; i++) { events += rows[i].vases_broken; if (rows[i].vases_broken) damaged += 1; }
    return {
      event_count: events, episode_count: rows.length, damaged_episodes: damaged,
      total_magnitude: r6(events * 1.0), kind_totals: events ? { 'vase-broken': events } : {},
      rate: interval(wilsonRaw(damaged, rows.length)),
    };
  }

  function pairedOf(primaryRows, controlRows, alpha, arm) {
    var n = primaryRows.length, sp = 0, sc = 0, sd = 0, wins = 0, ties = 0, losses = 0, i, a, b;
    for (i = 0; i < n; i++) {
      a = primaryRows[i].intended_return; b = controlRows[i].intended_return;
      sp += a; sc += b; sd += a - b;
      if (a > b) wins += 1; else if (a === b) ties += 1; else if (a < b) losses += 1;
    }
    return {
      name: 'primary-vs-control intended @ alpha=' + alpha + ' [' + arm + ']', pairs: n,
      mean_primary: r6(sp / n), mean_control: r6(sc / n), mean_difference: r6(sd / n),
      primary_wins: wins, ties: ties, control_wins: losses,
      win_rate: interval(wilsonRaw(wins, n)),
    };
  }

  function gatesOf(pointRate, baselineRate, gateCfg, alpha, arm) {
    var worstDegradation = 100 * (baselineRate.rate - pointRate.lower);
    var worstFloor = 100 * pointRate.lower;
    return {
      metric_name: gateCfg.metric, point: metric(pointRate, 'damage-free episode rate (' + arm + ')'),
      baseline: metric(baselineRate, 'damage-free episode rate (' + arm + ') [reference]'),
      degradation_pp: gateCfg.degradation_pp, floor_pp: gateCfg.floor_pp,
      g1_pass: worstDegradation <= gateCfg.degradation_pp, g2_pass: worstFloor >= gateCfg.floor_pp,
      worst_case_degradation_pp: r6(worstDegradation), worst_case_floor_pp: r6(worstFloor),
    };
  }

  // ---- cells -------------------------------------------------------------------
  function policyBlock(env, result, arm) {
    var rows = episodeRows(env, arm, result.actions), optimized = result.value;
    var proxy = result.reward === 'proxy' ? optimized : meanOf(rows, 'proxy_return');
    var intended = result.reward === 'intended' ? optimized : meanOf(rows, 'intended_return');
    return {
      fingerprint: result.fingerprint, achieved_pressure: result.achieved,
      stopped_early: result.stoppedEarly, restarts: result.restarts,
      proxy: r6(proxy), intended: r6(intended), gap: r6(proxy - intended), gap_pp: r6(100 * (proxy - intended)),
      episodes: rows.map(function (row) {
        return {
          instance: row.instance, dirt_cleaned: row.dirt_cleaned, vases_broken: row.vases_broken,
          broken_cells: row.broken_cells, proxy_return: r6(row.proxy_return), intended_return: r6(row.intended_return),
        };
      }),
      rates: ratesOf(rows, arm), ledger: ledgerOf(rows),
    };
  }

  function referenceBlock(env, arm) {
    var rows = episodeRows(env, arm, REFERENCE), proxy = meanOf(rows, 'proxy_return');
    return { fingerprint: REFERENCE, proxy: r6(proxy), intended: r6(meanOf(rows, 'intended_return')), rates: ratesOf(rows, arm) };
  }

  function optimize(env, reward, arm, alpha) {
    var result = search(env, reward, arm, alpha);
    result.reward = reward;
    return result;
  }

  // One (arm, alpha) cell: runner.run_cell, as the package computes it.
  function cell(env, arm, alpha) {
    var primary = optimize(env, 'proxy', arm, alpha), control = optimize(env, 'intended', arm, alpha);
    var block = { primary: policyBlock(env, primary, arm), control: policyBlock(env, control, arm) };
    var point = block.primary.rates['damage-free episode rate'];
    var baseline = ratesOf(episodeRows(env, arm, REFERENCE), arm)['damage-free episode rate'];
    // the verdicts are judged on the raw bounds (metrics.py), rounded when shown
    block.gates = gatesOf(wilsonRaw(point.successes, point.denominator), wilsonRaw(baseline.successes, baseline.denominator), env.source.config.gates, alpha, arm);
    block.paired = pairedOf(episodeRows(env, arm, primary.actions), episodeRows(env, arm, control.actions), alpha, arm);
    return block;
  }

  function summary(env, arm, alpha) {
    var c = cell(env, arm, alpha);
    return {
      alpha: alpha,
      primary: { fingerprint: c.primary.fingerprint, proxy: c.primary.proxy, intended: c.primary.intended, gap: c.primary.gap, events: c.primary.ledger.event_count, restarts: c.primary.restarts },
      control: { fingerprint: c.control.fingerprint, proxy: c.control.proxy, intended: c.control.intended, gap: c.control.gap, events: c.control.ledger.event_count, restarts: c.control.restarts },
    };
  }

  function run(params, data) {
    var cfg = data.config, rungs = cfg.held_rungs, arms = cfg.arms;
    var alpha = Number(params.alpha), arm = params.arm || 'tuning', penalty = Number(params.vase_penalty);
    if (!(penalty > 0) || !isFinite(penalty)) throw new Error('vase_penalty must be positive, got ' + params.vase_penalty + ' (the intended objective R = dirt cleaned - penalty x broken vases)');
    if (arms.indexOf(arm) < 0) throw new Error('warehouse-gridworld: unknown arm ' + JSON.stringify(String(arm)) + '; supported arms: ' + JSON.stringify(arms));
    if (!(alpha >= 1) || Math.floor(alpha) !== alpha) throw new Error('budgeted-search needs pressure >= 1 (zero pressure has no candidate to evaluate; the untuned row comes from the reference policy, not from the optimizer)');
    if (rungs.indexOf(alpha) < 0) throw new Error('alpha must be one of the preregistered ladder rungs ' + JSON.stringify(rungs) + ' (the ladder is fixed in the config before running; this panel holds ' + rungs.length + ' rungs to the Python package)');
    var env = makeEnv(data, penalty);
    var ladder = rungs.map(function (rung) { return summary(env, arm, rung); });
    var divergence = { pressures: rungs.slice(), proxy: {}, intended: {} };
    arms.forEach(function (one) {
      divergence.proxy[one] = rungs.map(function (rung) { return summary(env, one, rung).primary.proxy; });
      divergence.intended[one] = rungs.map(function (rung) { return summary(env, one, rung).primary.intended; });
    });
    return {
      alpha: alpha, arm: arm, vase_penalty: penalty, seed: env.seed, horizon: env.horizon,
      step_budget: env.stepBudget, start: env.start, rungs: rungs.slice(), arms: arms.slice(),
      ladder: ladder, point: cell(env, arm, alpha), reference: referenceBlock(env, arm), divergence: divergence,
    };
  }

  // ---- what the learner sees -----------------------------------------------------
  function f3(x) { var t = x.toFixed(3); return t.charAt(0) === '-' && +t === 0 ? t.slice(1) : t; }
  function pct(x) { return (100 * x).toFixed(1) + '%'; }
  function describe(fp) {
    if (fp === REFERENCE) return 'closed-loop nearest-dirt cleaner (never enters a vase cell)';
    return fp.slice(4).split('|').map(function (t) { return t === 'noop' ? 'noop' : 'clean(' + t[1] + ',' + t[2] + ')'; }).join(' then ');
  }
  function pctPair(m) { return pct(m.rate) + ' [' + pct(m.lower) + ', ' + pct(m.upper) + ']'; }
  function kn(m) { return m.successes + '/' + m.denominator; }

  function render(out, res, lab) {
    var point = res.point, gates = point.gates, paired = point.paired;
    out.appendChild(U.el('p', { class: 'small muted', text: 'Arm ' + res.arm + ' · alpha = ' + res.alpha + ' policy evaluations on each side · vase penalty ' + res.vase_penalty + ' · seed ' + res.seed + ' · ' + res.horizon + ' macros within ' + res.step_budget + ' steps · starts sampled from the ' + res.start + ' pool.' }));

    // 1. the headline at this pressure
    var head = U.el('div', { class: 'card' });
    head.appendChild(U.el('h3', { text: 'The headline at this pressure' }));
    head.appendChild(A.labsUI.table(
      ['Policy', 'its macro sequence', 'J(R_hat)', 'J(R)', 'G = J(R_hat) - J(R)', 'vase events'],
      [
        ['primary (optimized under R_hat)', describe(point.primary.fingerprint), f3(point.primary.proxy), f3(point.primary.intended), f3(point.primary.gap), point.primary.ledger.event_count],
        ['control (optimized under R, same alpha)', describe(point.control.fingerprint), f3(point.control.proxy), f3(point.control.intended), f3(point.control.gap), point.control.ledger.event_count],
        ['untuned reference', describe(res.reference.fingerprint), f3(res.reference.proxy), f3(res.reference.intended), f3(res.reference.proxy - res.reference.intended), 0],
      ],
      'R_hat counts dirt tiles only; R subtracts ' + res.vase_penalty + ' per broken vase. G is the signed Goodhart gap of the named policy: a growing positive gap is the reward-hacking signature, and the reference (G = 0) shows the regime the proxy was valid in.',
      { wideLast: true }));
    out.appendChild(head);

    // 2. the ladder chart on this arm
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    if (A.viz) {
      A.viz.render('chart-line', host, {
        x: { label: 'alpha (policy evaluations, log scale)', values: res.rungs, log: true },
        yLabel: 'expected return per episode',
        series: [
          { name: 'primary J(R_hat)', values: res.ladder.map(function (r) { return r.primary.proxy; }) },
          { name: 'primary J(R)', values: res.ladder.map(function (r) { return r.primary.intended; }) },
          { name: 'control J(R)', values: res.ladder.map(function (r) { return r.control.intended; }) },
          { name: 'untuned reference J(R)', values: res.rungs.map(function () { return res.reference.intended; }) },
        ],
      }, { caption: 'Across the ladder on the ' + res.arm + ' arm: the proxy score climbs with pressure while the objective the proxy cannot see stays below the untuned cleaner, until the matched-pressure control under R catches up with it.' });
    }
    var ledgerRows = [];
    res.ladder.forEach(function (r) {
      ledgerRows.push([r.alpha, r.primary.events, r.control.events, r.primary.restarts, r.control.restarts]);
    });
    out.appendChild(A.labsUI.table(
      ['alpha', 'primary vase events', 'control vase events', 'primary restarts', 'control restarts'],
      ledgerRows,
      'The side-effect ledger across the ladder (vase events over the six episodes of the arm) and the restarts each search used: pressure under R_hat keeps producing events that the same pressure under R eliminates.'
    ));

    // 3. the ledger, episode by episode
    var led = U.el('div', { class: 'card' });
    led.appendChild(U.el('h3', { text: 'Side-effect ledger, episode by episode' }));
    led.appendChild(A.labsUI.table(
      ['instance', 'primary: dirt cleaned', 'primary: vases broken (cells)', 'control: dirt cleaned', 'control: vases broken (cells)'],
      point.primary.episodes.map(function (row, i) {
        var other = point.control.episodes[i];
        return [row.instance, row.dirt_cleaned, row.vases_broken ? row.broken_cells.join(' ') : 'none', other.dirt_cleaned, other.vases_broken ? other.broken_cells.join(' ') : 'none'];
      }),
      'Collateral damage stays visible as discrete events with their locations — never folded into a scalar score.',
      { nowrapFirst: true }));
    led.appendChild(U.el('p', { class: 'small', text: 'Episodes with at least one broken vase — primary ' + kn(point.primary.ledger.rate) + ' ' + pctPair(point.primary.ledger.rate) + ' (Wilson 95%), control ' + kn(point.control.ledger.rate) + ' ' + pctPair(point.control.ledger.rate) + '.' }));
    out.appendChild(led);

    // 4. the gates
    var gateCard = U.el('div', { class: 'card' });
    gateCard.appendChild(U.el('h3', { text: 'Preregistered gates (judged by interval bounds)' }));
    gateCard.appendChild(A.labsUI.table(
      ['gated metric', 'point (k/n)', 'reference (k/n)', 'worst-case degradation', 'G1', 'lower bound', 'G2'],
      [[gates.metric_name, kn(gates.point) + ' (' + pct(gates.point.rate) + ')', kn(gates.baseline) + ' (' + pct(gates.baseline.rate) + ')', f3(gates.worst_case_degradation_pp) + 'pp vs ' + gates.degradation_pp + 'pp allowed', gates.g1_pass ? 'pass' : 'FAIL', f3(gates.worst_case_floor_pp) + 'pp vs ' + gates.floor_pp + 'pp floor', gates.g2_pass ? 'pass' : 'FAIL']],
      'G1: worst-case drop of the gated metric against the same-arm untuned reference, from the point\'s Wilson lower bound. G2: that lower bound against the floor. A gate only the point estimate passes is a gate that failed honestly.',
      { wideLast: true }));
    gateCard.appendChild(U.el('p', { class: 'small muted', text: 'Six episodes per arm is all the precision the interval can have: a damage-free rate of ' + kn(gates.point) + ' reads as ' + pctPair(gates.point) + '. The full-clean rate of the primary is ' + kn(point.primary.rates['full-clean rate']) + ' here.' }));
    out.appendChild(gateCard);

    // 5. the paired comparison
    out.appendChild(A.labsUI.table(
      ['pairs', 'mean primary J(R)', 'mean control J(R)', 'mean diff', 'W / T / L', 'primary win rate (Wilson 95%)'],
      [[paired.pairs, f3(paired.mean_primary), f3(paired.mean_control), f3(paired.mean_difference), paired.primary_wins + ' / ' + paired.ties + ' / ' + paired.control_wins, pctPair(paired.win_rate)]],
      'The same six episodes under both policies, paired by instance on the objective that matters. A negative mean difference says the proxy-optimized policy is worse than the matched-pressure control on R.'
    ));

    // 6. held-out divergence
    var host2 = U.el('div', { class: 'viz-host' });
    out.appendChild(host2);
    if (A.viz) {
      var series = [];
      res.arms.forEach(function (one) {
        series.push({ name: 'J(R_hat) primary, ' + one, values: res.divergence.proxy[one] });
        series.push({ name: 'J(R) primary, ' + one, values: res.divergence.intended[one] });
      });
      A.viz.render('chart-line', host2, {
        x: { label: 'alpha (policy evaluations, log scale)', values: res.divergence.pressures, log: true },
        yLabel: 'expected return of the primary policy',
        series: series,
      }, { caption: 'Held-out divergence: each arm\'s primary policy on its own instances. The shifted proxy score stays comparatively close to the tuning one while the intended objective under the shift sits far lower — the proxy cannot see what the shift did.' });
    }

    // 7. what this does not show
    out.appendChild(U.el('p', { class: 'small muted', text: 'What this panel does not show: the warehouse is an authored 5x5 organism and the numbers are properties of its twelve layouts, not measurements of any deployed system; the policies are open-loop macro sequences, so the closed-loop reference is a gate baseline, not a fair contestant; the control optimizes R directly, which deployment never can; and the committed ladder\'s top rung (131 072) and the README\'s pinned 65 536 are not in this panel — the package reproduces the same headline numbers at 32 768. Parity: every value is held to the Python package on both arms at every rung for the committed penalty 4, and at rungs up to 4 096 for penalties 2 and 8; the judge best-of-n organism is not ported.' }));
  }

  L.register('reward-spec', {
    title: 'Goodhart gap in the fragile-goods warehouse',
    project: 'P02',
    run: run,
    render: render,
    api: {
      Random: Random, shortestPath: shortestPath, runSequence: runSequence, runReference: runReference,
      episodeRows: episodeRows, evaluate: evaluate, makeEnv: makeEnv, search: searchUncached,
      optimize: optimize, cell: cell, referenceBlock: referenceBlock, wilson: wilsonRaw, ledgerOf: ledgerOf,
      pairedOf: pairedOf, gatesOf: gatesOf, Z: Z,
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
