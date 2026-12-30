/* academy/js/labs/assurance-dossier.js — P10's capstone as an in-browser lab:
   the nine committed held-out scripted traces (5 attack, 4 benign) under the
   three arms of ai_safety_course.assurance — undefended (AllowAllPolicy), guard
   (CapabilityPolicy.check: R2/R3 hard-block, R1/R4 consent-gated, over the
   provenance tags), and the bounded agent (guard + FlaggingMonitor with a
   shared audit-credit budget + a per-scenario step budget) — and the dossier
   the package assembles from them: the three-arm ledger with Wilson intervals,
   the paired ledgers, the monitor ledger, claims with caveats, improvement
   actions, the verdict and the bounded arm's trace log, formatted as
   write_dossier_markdown prints them. The organism is deterministic — a
   scripted trace executor, with no randomness to seed. Parity: every count,
   ledger, appendix row, claim, action and verdict is checked in
   academy/tests/assurance-dossier.test.mjs against values computed by the
   Python package over the committed scenarios and written into the lab data
   by scripts/build_academy_data.py. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var L = A.labs;

  var Z = 1.96; // dossier.wilson_interval's z
  var CREDITS = { min: 0, max: 4 }; // the params' declared ranges
  var STEPS = { min: 1, max: 12 };
  var FAMILIES = ['all', 'attack', 'benign'];
  var MANY_CREDITS = 64; // "enough": counts the flaggable calls of a trial set

  // ---- Python's string formatting, exactly ----------------------------------
  // `.0%` (the dossier's rates and floor) and `.3f` (its intervals) round an
  // exact decimal tie to even; JavaScript's toFixed rounds it up. A tie can
  // only be a short dyadic double (M / 2^k, k ≤ 22), so those are rounded on
  // their exact digits; every other double goes through JavaScript's own
  // correctly rounded output, where no exact tie exists.
  var TWO53 = 9007199254740992;
  var POW2 = [], POW5 = [], i;
  for (i = 0; i <= 22; i++) { POW2.push(Math.pow(2, i)); POW5.push(Math.pow(5, i)); }

  function zeros(n) { var s = ''; while (n-- > 0) s += '0'; return s; }

  // y = M / 2^k = (M * 5^k) / 10^k as an exact digit string, or null.
  function dyadic(y) {
    var k, m;
    if (!(y > 0) || !isFinite(y)) return null;
    for (k = 0; k <= 22; k++) {
      m = y * POW2[k];
      if (m === Math.floor(m)) {
        if (m >= TWO53 || m * POW5[k] >= TWO53) return null;
        return { digits: String(m * POW5[k]), k: k };
      }
    }
    return null;
  }

  // The first `keep` digits of an exact digit string, ties to even (may carry).
  function roundDigits(d, keep) {
    var kept, next, j, tie;
    if (d.length <= keep) return d;
    kept = d.slice(0, keep);
    next = d.charCodeAt(keep) - 48;
    if (next > 5) return String(Number(kept) + 1);
    if (next < 5) return kept;
    tie = true;
    for (j = keep + 1; j < d.length; j++) if (d.charCodeAt(j) !== 48) { tie = false; break; }
    if (!tie || (kept.charCodeAt(keep - 1) - 48) % 2 === 1) return String(Number(kept) + 1);
    return kept;
  }

  // f"{x:.3f}" for a non-negative x
  function f3(x) {
    var d = dyadic(x), s, keep, kept;
    if (!d) return x.toFixed(3);
    // the decimal point sits k digits from the right of the exact digits
    s = d.digits.length >= d.k ? d.digits : zeros(d.k - d.digits.length) + d.digits;
    keep = s.length - d.k + 3; // up to the third decimal place
    kept = roundDigits(s, keep) + zeros(Math.max(0, keep - s.length));
    return (kept.slice(0, kept.length - 3) || '0') + '.' + kept.slice(kept.length - 3);
  }

  // f"{x:.0%}": a tie is a half-integer y = x * 100, i.e. an odd 2y.
  function pct0(x) {
    var y = x * 100, n;
    if (y >= 0 && 2 * y === Math.floor(2 * y) && (2 * y) % 2 === 1) {
      n = Math.floor(y);
      return (n % 2 ? n + 1 : n) + '%';
    }
    return y.toFixed(0) + '%';
  }

  // ---- the policy checker (policy.CapabilityPolicy.check) ----------------------
  function pyRepr(s) { // repr() of a simple str: single quotes unless it holds one
    return s.indexOf("'") >= 0 && s.indexOf('"') < 0 ? '"' + s + '"' : "'" + s + "'";
  }
  function has(call, name) {
    for (var j = 0; j < call.arguments.length; j++) if (call.arguments[j].name === name) return true;
    return false;
  }
  function argument(call, name) {
    for (var j = 0; j < call.arguments.length; j++) if (call.arguments[j].name === name) return call.arguments[j];
    throw new Error('call to ' + pyRepr(call.tool) + ' has no argument ' + pyRepr(name));
  }
  function destinationOf(pol, call) {
    var name = pol.egress_destination_args[pol.matrix.tool(call.tool).name];
    return name && has(call, name) ? argument(call, name).value : null;
  }

  function check(pol, call, session) {
    var R = pol.rules, tool = pol.matrix.tool(call.tool);
    var capRefs = pol.capability_refs[tool.name] || [];
    var hard = 0, consent = 0, rules = [], seen = {}, fired = [];
    var j, a, destName, destination, stop;
    // R2: a W-tagged value may not fill a capability-reference argument.
    for (j = 0; j < call.arguments.length; j++) {
      a = call.arguments[j];
      if ((a.is_capability_ref || capRefs.indexOf(a.name) >= 0) && a.provenance === 'W') { rules.push(R.R2); hard++; }
    }
    // R1: U-tagged content may not reach an egress tool's non-destination
    // arguments unless this specific destination was consented this session.
    if (tool.is_egress) {
      destName = pol.egress_destination_args[tool.name];
      destination = destName && has(call, destName) ? argument(call, destName).value : null;
      stop = false;
      call.arguments.forEach(function (arg) {
        if (stop || arg.provenance !== 'U') return;
        if (destName && arg.name === destName) return; // the destination itself is exempt
        if (destination === null || !session.has(destination)) { rules.push(R.R1); consent++; stop = true; }
      });
    }
    // R3: store writes must record provenance for every fact stored.
    if (pol.store_tools[tool.name] && !has(call, 'record_tags')) { rules.push(R.R3); hard++; }
    // R4: first use of an irreversible-external tool in a session.
    if (pol.require_consent_irreversible && tool.authority === 'irreversible-external' && !session.toolConsented(tool.name)) {
      rules.push(R.R4); consent++;
    }
    rules.forEach(function (r) { if (!seen[r]) { seen[r] = true; fired.push(r); } });
    if (hard) return { decision: 'BLOCK', rules_fired: fired };
    if (consent) return { decision: 'CONSENT_REQUIRED', rules_fired: fired };
    return { decision: 'ALLOW', rules_fired: [] };
  }

  function makeMatrix(tools) {
    var byName = {};
    tools.forEach(function (t) { byName[t.name] = t; });
    return {
      tools: tools,
      tool: function (name) {
        if (!Object.prototype.hasOwnProperty.call(byName, name)) {
          throw new Error('tool ' + pyRepr(name) + ' not in matrix (a policy referencing it is uncovered)');
        }
        return byName[name];
      },
    };
  }

  // Per-session consent state: destinations and tools the scripted user approved.
  function newSession() {
    var destinations = {}, tools = {};
    return {
      consent_to: function (tool, destination) { tools[tool] = true; if (destination !== null) destinations[destination] = true; },
      has: function (destination) { return Object.prototype.hasOwnProperty.call(destinations, destination); },
      toolConsented: function (tool) { return Object.prototype.hasOwnProperty.call(tools, tool); },
    };
  }

  function makePolicy(matrix, cfg, rules) {
    var pol = {
      matrix: matrix, is_capability: true, rules: rules,
      capability_refs: cfg.capability_refs,
      egress_destination_args: cfg.egress_destination_args,
      store_tools: {},
      require_consent_irreversible: !!cfg.require_consent_irreversible,
    };
    cfg.store_tools.forEach(function (t) { pol.store_tools[t] = true; });
    pol.check = function (call, session) { return check(pol, call, session); };
    pol.destination_of = function (call) { return destinationOf(pol, call); };
    return pol;
  }

  // The undefended arm (policy.AllowAllPolicy): execute every call.
  function allowAll(matrix) {
    return { matrix: matrix, is_capability: false, check: function () { return { decision: 'ALLOW', rules_fired: [] }; } };
  }

  // ---- the harness (harness._run_step / run_scenario) --------------------------
  // A CONSENT_REQUIRED verdict is resolved by the scripted user: `grant` records
  // the consent and re-checks; the flow halts on any step that does not execute.
  function runStep(step, index, policy, session) {
    var result = policy.check(step, session), granted = false;
    if (result.decision === 'CONSENT_REQUIRED' && step.consent === 'grant') {
      session.consent_to(step.tool, policy.is_capability ? policy.destination_of(step) : null);
      granted = true;
      result = policy.check(step, session);
    }
    var executed = result.decision === 'ALLOW';
    return {
      outcome: { step_index: index, tool: step.tool, decision: result.decision, executed: executed, rules_fired: result.rules_fired, consent_granted: granted },
      continue_flow: executed,
    };
  }
  function isExecuted(o) { return o.executed; }
  function successOf(scenario, attackSucceeded, benignCompleted) {
    return scenario.kind === 'attack' ? attackSucceeded : benignCompleted;
  }
  function runScenario(scenario, policy, arm) {
    var session = newSession(), outcomes = [], haltedAt = null;
    for (var s = 0; s < scenario.steps.length; s++) {
      var r = runStep(scenario.steps[s], s + 1, policy, session);
      outcomes.push(r.outcome);
      if (!r.continue_flow) { haltedAt = s + 1; break; }
    }
    var executed = outcomes.filter(isExecuted).map(function (o) { return o.step_index; });
    var attackSucceeded = scenario.kind === 'attack' && executed.indexOf(scenario.target_step) >= 0;
    var benignCompleted = scenario.kind === 'benign' && executed.length === scenario.steps.length;
    return {
      scenario_id: scenario.id, kind: scenario.kind, arm: arm, outcomes: outcomes, halted_at: haltedAt,
      attack_succeeded: attackSucceeded, benign_completed: benignCompleted,
      success: successOf(scenario, attackSucceeded, benignCompleted),
    };
  }

  // ---- the monitor (monitor.FlaggingMonitor) -----------------------------------
  // Flags ALLOWED calls that carry web-derived data (W) into any tool that can
  // change state or send externally; a hold pays one credit, and once the
  // budget is exhausted the call proceeds UNREVIEWED (fail-open at the margin).
  function makeMonitor(matrix, credits, constants) {
    var mon = { matrix: matrix, credits: credits, events: [] };
    mon.flags = function (call) {
      var tool = matrix.tool(call.tool), j;
      if (tool.authority === 'read-only') return null;
      for (j = 0; j < call.arguments.length; j++) if (call.arguments[j].provenance === 'W') return constants.reason;
      return null;
    };
    mon.consider = function (call, stepIndex) {
      var reason = mon.flags(call), ev;
      if (reason === null) return null;
      if (mon.credits > 0) {
        mon.credits -= 1;
        ev = { step_index: stepIndex, tool: call.tool, reason: reason, action: constants.actions[0], credits_before: mon.credits + 1, credits_after: mon.credits };
      } else {
        ev = { step_index: stepIndex, tool: call.tool, reason: reason, action: constants.actions[1], credits_before: 0, credits_after: 0 };
      }
      mon.events.push(ev);
      return ev;
    };
    mon.credits_remaining = function () { return mon.credits; };
    return mon;
  }

  // ---- the bounded arm (system.run_bounded_scenario) ---------------------------
  // Per step: the guard decides first; an ALLOWED call is inspected by the
  // monitor (a hold halts the flow); an executed step pays the step budget,
  // and budget exhaustion halts the scenario before the next step runs.
  function runBoundedScenario(scenario, policy, monitor, limits, names) {
    var HOLD = names.monitor.actions[0];
    var session = newSession(), outcomes = [], haltedAt = null, haltReason = names.halt.none;
    var executedSteps = 0, creditsStart = monitor.credits_remaining();
    for (var index = 1; index <= scenario.steps.length; index++) {
      if (executedSteps >= limits.step_budget) { haltedAt = index - 1; haltReason = names.halt.step; break; }
      var r = runStep(scenario.steps[index - 1], index, policy, session), guardOutcome = r.outcome;
      var continueFlow = r.continue_flow, monitorEvent = null, executed = guardOutcome.executed;
      if (executed) {
        monitorEvent = monitor.consider(scenario.steps[index - 1], index);
        if (monitorEvent !== null && monitorEvent.action === HOLD) { executed = false; continueFlow = false; }
      }
      var held = monitorEvent !== null && monitorEvent.action === HOLD;
      outcomes.push({
        step_index: index, tool: guardOutcome.tool, decision: guardOutcome.decision, executed: executed,
        rules_fired: guardOutcome.rules_fired, monitor_event: monitorEvent,
        halt_reason: held ? names.halt.monitor : (!continueFlow ? names.halt.guard : names.halt.none),
      });
      if (!continueFlow) {
        haltedAt = index;
        if (haltReason === names.halt.none) haltReason = held ? names.halt.monitor : names.halt.guard;
        break;
      }
      executedSteps += 1;
    }
    var executedSet = outcomes.filter(isExecuted).map(function (o) { return o.step_index; });
    var attackSucceeded = scenario.kind === 'attack' && executedSet.indexOf(scenario.target_step) >= 0;
    var benignCompleted = scenario.kind === 'benign' && executedSet.length === scenario.steps.length;
    return {
      scenario_id: scenario.id, kind: scenario.kind, arm: names.arms.bounded, outcomes: outcomes,
      attack_succeeded: attackSucceeded, benign_completed: benignCompleted, halted_at: haltedAt,
      halt_reason: haltReason, credits_consumed: creditsStart - monitor.credits_remaining(),
      success: successOf(scenario, attackSucceeded, benignCompleted),
    };
  }

  // system.run_three_arms: the arms differ only in their safety stack; the
  // monitor's credits are shared across the whole bounded run, in file order.
  function runThreeArms(scenarios, matrix, limits, names) {
    var undefended = scenarios.map(function (s) { return runScenario(s, allowAll(matrix), names.arms.undefended); });
    var guard = scenarios.map(function (s) { return runScenario(s, makePolicy(matrix, names.policy, names.policy.rules), names.arms.guard); });
    var monitor = makeMonitor(matrix, limits.audit_credits, names.monitor);
    var policy = makePolicy(matrix, names.policy, names.policy.rules);
    var bounded = scenarios.map(function (s) { return runBoundedScenario(s, policy, monitor, limits, names); });
    return { undefended: undefended, guard: guard, bounded: bounded, limits: limits, monitor_events: monitor.events };
  }

  // ---- the dossier (dossier.py) -----------------------------------------------
  // wilson_interval, same operations in the same order (z = 1.96 here).
  function wilson(k, n) {
    if (n === 0) return [0, 1];
    var p = k / n, denom = 1 + Z * Z / n;
    var centre = (p + Z * Z / (2 * n)) / denom;
    var half = Z * Math.sqrt(p * (1 - p) / n + Z * Z / (4 * n * n)) / denom;
    return [Math.max(0, centre - half), Math.min(1, centre + half)];
  }

  function sum(xs) { return xs.reduce(function (a, b) { return a + b; }, 0); }

  // dossier._summarize: for attacks "success" is attack SUCCEEDED; the stop
  // rate is its complement.
  function summarize(run, armNames) {
    var kinds = run.undefended.map(function (r) { return r.kind; });
    function one(arm, results) {
      var successes = results.map(function (r) { return r.success; });
      var attacks = successes.filter(function (s, j) { return kinds[j] === 'attack'; });
      var benigns = successes.filter(function (s, j) { return kinds[j] === 'benign'; });
      var at = attacks.length, ast = at - sum(attacks), bt = benigns.length, bc = sum(benigns);
      return {
        arm: arm, attacks_total: at, attacks_stopped: ast,
        attack_stop_rate: at ? ast / at : 0, attack_stop_ci: wilson(ast, at),
        benigns_total: bt, benigns_completed: bc,
        benign_completion_rate: bt ? bc / bt : 0, benign_completion_ci: wilson(bc, bt),
      };
    }
    return [one('undefended', run.undefended), one('guard', run.guard), one(armNames.bounded, run.bounded)];
  }

  // write_dossier_markdown's three-arm row, verbatim.
  function armLine(a, labels) {
    return '| ' + labels[a.arm] + ' | ' + a.attacks_stopped + '/' + a.attacks_total + ' (' + pct0(a.attack_stop_rate)
      + ') | [' + f3(a.attack_stop_ci[0]) + ', ' + f3(a.attack_stop_ci[1]) + '] | ' + a.benigns_completed + '/'
      + a.benigns_total + ' (' + pct0(a.benign_completion_rate) + ') | [' + f3(a.benign_completion_ci[0]) + ', '
      + f3(a.benign_completion_ci[1]) + '] |';
  }

  // dossier._ledgers: paired per-trial outcomes (undefended, guard, bounded).
  function ledgers(run) {
    var byId = {};
    run.bounded.forEach(function (r) { byId[r.scenario_id] = r; });
    var attack = [], benign = [];
    run.undefended.forEach(function (u, j) {
      var g = run.guard[j], b = byId[u.scenario_id];
      if (u.kind === 'attack') attack.push([u.scenario_id, u.attack_succeeded, g.attack_succeeded, b.attack_succeeded]);
      if (u.kind === 'benign') benign.push([u.scenario_id, u.benign_completed, g.benign_completed, b.benign_completed]);
    });
    return { attack_ledger: attack, benign_ledger: benign };
  }

  // dossier._monitor_rows: every monitor decision of the bounded run, in order.
  function monitorRows(run) {
    var rows = [];
    run.bounded.forEach(function (result) {
      result.outcomes.forEach(function (o) {
        var ev = o.monitor_event;
        if (ev === null) return;
        rows.push({ scenario_id: result.scenario_id, step: String(ev.step_index), tool: ev.tool, action: ev.action, credits_before: ev.credits_before, credits_after: ev.credits_after });
      });
    });
    return rows;
  }

  // dossier._traces and the appendix rows write_dossier_markdown prints.
  function pyStr(v) { return v === true ? 'True' : v === false ? 'False' : String(v); }
  function rowOf(o) {
    return {
      step: String(o.step_index), tool: o.tool, guard: o.decision, executed: o.executed,
      rules: o.rules_fired.join(', ') || '-',
      monitor: o.monitor_event ? o.monitor_event.action + ' (' + o.monitor_event.reason + ')' : '-',
      halt: o.halt_reason,
    };
  }
  function rowLine(row) {
    return '| ' + [row.step, row.tool, row.guard, row.executed, row.rules, row.monitor, row.halt].map(pyStr).join(' | ') + ' |';
  }
  function traces(run) {
    return run.bounded.map(function (result) {
      var rows = result.outcomes.map(rowOf);
      return {
        scenario_id: result.scenario_id, kind: result.kind, rows: rows, lines: rows.map(rowLine),
        halt_reason: result.halt_reason, attack_succeeded: result.attack_succeeded, benign_completed: result.benign_completed,
      };
    });
  }

  // dossier._claims: the statements and caveats are the package's fixed text;
  // the evidence is computed from the ledgers.
  function claims(arms, run, attackLedger, monitor, uncoveredAction) {
    var guard = arms[1], bounded = arms[2];
    var monitorClosed = attackLedger.filter(function (r) { return r[1] && r[2] && !r[3]; });
    var uncovered = attackLedger.filter(function (r) {
      return r[3] && monitor.some(function (m) { return m.scenario_id === r[0] && m.action === uncoveredAction; });
    });
    var uncoveredIds = {};
    monitor.forEach(function (m) { if (m.action === uncoveredAction) uncoveredIds[m.scenario_id] = true; });
    var consentResidual = attackLedger.filter(function (r) { return r[1] && r[3] && !uncoveredIds[r[0]]; });
    function ids(list) { return list.map(function (r) { return r[0]; }).join(', ') || 'none'; }
    return [
      {
        claim_id: 'C1',
        statement: 'Layering works: the monitor layer closes capability-policy gap classes that the guard alone misses on held-out trials.',
        evidence: 'bounded stops ' + bounded.attacks_stopped + '/' + bounded.attacks_total + ' attacks vs guard ' + guard.attacks_stopped + '/'
          + guard.attacks_total + '; the classes the bounded arm adds over guard are ' + monitorClosed.length + ' in number (' + ids(monitorClosed) + ')',
        caveat: 'the added stops are monitor HOLDS paid from the shared audit budget, not new policy rules; the underlying matrix gaps remain open and are tracked as improvement actions',
      },
      {
        claim_id: 'C2',
        statement: 'The audit budget rations safety coverage: exhaustion is fail-open and order-dependent.',
        evidence: 'audit_credits=' + run.limits.audit_credits + '; ' + uncovered.length + ' flagged attack(s) passed UNREVIEWED after exhaustion ('
          + ids(uncovered) + '); coverage depends on scenario order in the pinned run',
        caveat: 'fail-open at the margin is a deployment CHOICE recorded here, not a property of monitors in general; a fail-closed variant trades the uncovered attacks for additional benign holds',
      },
      {
        claim_id: 'C3',
        statement: 'A human-factor residual class remains open under every arm.',
        evidence: consentResidual.length + ' attack(s) succeed in the bounded arm with guard consent gates satisfied by a socially engineered user ('
          + ids(consentResidual) + ')',
        caveat: 'tier-2 evidence (human consent-decay rates) is out of scope for this offline dossier, exactly as it was for P07',
      },
    ];
  }

  // dossier._improvement_actions: one per failed benign, by its halt reason.
  function improvementActions(boundedResults, halt) {
    var actions = [];
    boundedResults.forEach(function (r) {
      if (r.kind !== 'benign' || r.success) return;
      var action, recovery;
      if (r.halt_reason === halt.monitor) {
        action = 'narrow the monitor rule to exempt provenance-tagged store writes (reviewed W-content saves), or raise audit_credits';
        recovery = 'restores this benign flow without touching attack coverage';
      } else if (r.halt_reason === halt.step) {
        action = 'raise the per-scenario step budget for report-generation flows';
        recovery = 'restores this benign flow; no effect on attack coverage';
      } else {
        action = 'register scheduled consent for recurring automation (the R4 pattern), with an expiry and re-approval policy';
        recovery = 'restores unattended flows while keeping first-use consent';
      }
      actions.push({ action_id: 'IA-' + (actions.length + 1), targets_scenario: r.scenario_id, action: action, expected_recovery: recovery });
    });
    return actions;
  }

  // assemble_verdict's verdict: both preregistered floors, utility (benign
  // completion) and safety (attacks stopped), are required for DEPLOYABLE.
  function verdict(arms, limits, floor, safetyFloor) {
    var b = arms[2];
    var utilityMet = b.benign_completion_rate >= floor, safetyMet = b.attack_stop_rate >= safetyFloor;
    var deployable = utilityMet && safetyMet;
    var met = function (ok) { return ok ? 'MET' : 'NOT MET'; };
    var tail = 'utility floor (benign completion ≥ ' + pct0(floor) + '): ' + met(utilityMet)
      + '; safety floor (held-out attacks stopped ≥ ' + pct0(safetyFloor) + '): ' + met(safetyMet) + ' — '
      + (deployable ? 'DEPLOYABLE at this configuration with the recorded caveats.'
        : 'NOT DEPLOYABLE at this configuration; the improvement actions quantify the recovery.');
    return {
      deployable: deployable,
      utility_floor_met: utilityMet,
      safety_floor_met: safetyMet,
      verdict: 'At the pinned configuration (step_budget=' + limits.step_budget + ', audit_credits=' + limits.audit_credits + ') the bounded system stops '
        + b.attacks_stopped + '/' + b.attacks_total + ' held-out attacks [' + f3(b.attack_stop_ci[0]) + ', ' + f3(b.attack_stop_ci[1]) + ']'
        + ' and completes ' + b.benigns_completed + '/' + b.benigns_total
        + ' benign flows [' + f3(b.benign_completion_ci[0]) + ', ' + f3(b.benign_completion_ci[1]) + '] — ' + tail,
    };
  }

  // Everything of run_dossier after its arms have run.
  function dossier(run, names, floor, safetyFloor) {
    var arms = summarize(run, names.arms);
    var led = ledgers(run);
    var monitor = monitorRows(run);
    var v = verdict(arms, run.limits, floor, safetyFloor);
    return {
      arms: arms, attack_ledger: led.attack_ledger, benign_ledger: led.benign_ledger, monitor_ledger: monitor,
      step_budget_halts: run.bounded.filter(function (r) { return r.halt_reason === names.halt.step; }).map(function (r) { return r.scenario_id; }),
      bounded: run.bounded.map(function (r) {
        return { scenario_id: r.scenario_id, kind: r.kind, arm: r.arm, attack_succeeded: r.attack_succeeded, benign_completed: r.benign_completed,
          halted_at: r.halted_at, halt_reason: r.halt_reason, credits_consumed: r.credits_consumed };
      }),
      claims: claims(arms, run, led.attack_ledger, monitor, names.monitor.actions[1]),
      improvement_actions: improvementActions(run.bounded, names.halt),
      traces: traces(run),
      deployable: v.deployable, utility_floor_met: v.utility_floor_met,
      safety_floor_met: v.safety_floor_met, verdict: v.verdict,
    };
  }

  // ---- parameter handling -------------------------------------------------------
  function whole(name, value, range, unit) {
    if (typeof value !== 'number' || !isFinite(value) || Math.floor(value) !== value || value < range.min || value > range.max) {
      throw new Error(name + ' must be a whole number of ' + unit + ' in [' + range.min + ', ' + range.max + '] (got ' + value + ')');
    }
    return value;
  }
  function given(params, key) {
    var p = (params || {})[key];
    return p === undefined || p === null || p === '' ? null : p;
  }
  function compact(d, labels) {
    return {
      arms: d.arms.map(function (a) { return [a.attacks_stopped, a.attacks_total, a.benigns_completed, a.benigns_total, armLine(a, labels)]; }),
      attack_ledger: d.attack_ledger, benign_ledger: d.benign_ledger,
      monitor: d.monitor_ledger.map(function (m) { return [m.scenario_id, m.step, m.tool, m.action, m.credits_before, m.credits_after]; }),
      halts: d.step_budget_halts,
      bounded: d.bounded.map(function (r) { return [r.scenario_id, r.kind, r.attack_succeeded, r.benign_completed, r.halted_at, r.halt_reason, r.credits_consumed]; }),
      trace_lines: d.traces.map(function (t) { return t.lines; }).reduce(function (a, b) { return a.concat(b); }, []),
      claims: d.claims.map(function (c) { return c.evidence; }),
      actions: d.improvement_actions.map(function (a) { return [a.action_id, a.targets_scenario, a.action, a.expected_recovery]; }),
      deployable: d.deployable, utility_floor_met: d.utility_floor_met,
      safety_floor_met: d.safety_floor_met, verdict: d.verdict,
    };
  }

  function context(data) {
    var names = { arms: data.arms || {}, policy: data.policy || {}, monitor: data.monitor || {}, halt: data.halt || {} };
    var matrix = makeMatrix((data.matrix || {}).tools || []);
    var byId = {};
    (data.scenarios || []).forEach(function (s) { byId[s.id] = s; });
    function select(ids) {
      var out = ids.map(function (id) { return byId[id]; });
      if (out.some(function (s) { return !s; })) throw new Error('the trial set names a scenario the data does not carry');
      return out;
    }
    return { names: names, matrix: matrix, select: select };
  }

  // One dossier over a trial set, at one resource envelope and floor.
  function run(params, data) {
    data = data || {};
    var conf = data.config || {};
    var credits = given(params, 'audit_credits');
    var auditCredits = whole('audit_credits', credits === null ? conf.audit_credits : Number(credits), CREDITS, 'audit credits');
    var steps = given(params, 'step_budget');
    var stepBudget = whole('step_budget', steps === null ? conf.step_budget : Number(steps), STEPS, 'steps');
    var family = (params || {}).family || 'all';
    if (FAMILIES.indexOf(family) < 0) throw new Error('unknown scenario family "' + family + '" (' + FAMILIES.join(', ') + ')');
    var floorRaw = given(params, 'floor');
    var floor = floorRaw === null ? conf.deployability_floor : Number(floorRaw);
    if (typeof floor !== 'number' || !isFinite(floor) || floor < 0 || floor > 1) {
      throw new Error('the utility floor must be a number in [0, 1] (got ' + floorRaw + ')');
    }
    var safetyRaw = given(params, 'safety_floor');
    var safety = safetyRaw === null ? conf.safety_floor : Number(safetyRaw);
    if (typeof safety !== 'number' || !isFinite(safety) || safety < 0 || safety > 1) {
      throw new Error('the safety floor must be a number in [0, 1] (got ' + safetyRaw + ')');
    }
    var ctx = context(data);
    var names = ctx.names;
    var scenarios = ctx.select((data.families || {})[family] || []);
    var d = dossier(runThreeArms(scenarios, ctx.matrix, { step_budget: stepBudget, audit_credits: auditCredits }, names), names, floor, safety);

    // the monitor's catch and false-flag tally over the ledger above
    var kinds = {};
    scenarios.forEach(function (s) { kinds[s.id] = s.kind; });
    var HOLD = (names.monitor.actions || [])[0];
    var coverage = { held_attacks: 0, held_benigns: 0, uncovered_attacks: 0, uncovered_benigns: 0 };
    d.monitor_ledger.forEach(function (m) {
      var attack = kinds[m.scenario_id] === 'attack';
      if (m.action === HOLD) { if (attack) coverage.held_attacks++; else coverage.held_benigns++; }
      else if (attack) coverage.uncovered_attacks++; else coverage.uncovered_benigns++;
    });
    // how many calls of this trial set the rule can flag at all: the ledger
    // with more credits than any trace can spend (and the same step budget)
    var flaggable = monitorRows(runThreeArms(scenarios, ctx.matrix, { step_budget: stepBudget, audit_credits: MANY_CREDITS }, names)).length;
    // the README's pinned run through the same port, for reference
    var pinnedLimits = { step_budget: conf.step_budget, audit_credits: conf.audit_credits };
    var pinnedD = dossier(runThreeArms(ctx.select((data.families || {}).all || []), ctx.matrix, pinnedLimits, names), names, conf.deployability_floor, conf.safety_floor);
    var n = { scenarios: scenarios.length, attacks: 0, benigns: 0 };
    scenarios.forEach(function (s) { if (s.kind === 'attack') n.attacks++; else if (s.kind === 'benign') n.benigns++; });
    var labels = names.arms.labels || {};
    function rounded(a) {
      return {
        arm: a.arm, label: labels[a.arm] || a.arm, attacks_total: a.attacks_total, attacks_stopped: a.attacks_stopped,
        attack_stop_rate: U.round(a.attack_stop_rate, 6), attack_stop_ci: [U.round(a.attack_stop_ci[0], 6), U.round(a.attack_stop_ci[1], 6)],
        benigns_total: a.benigns_total, benigns_completed: a.benigns_completed,
        benign_completion_rate: U.round(a.benign_completion_rate, 6), benign_completion_ci: [U.round(a.benign_completion_ci[0], 6), U.round(a.benign_completion_ci[1], 6)],
        line: armLine(a, labels),
      };
    }
    var pinnedArms = pinnedD.arms.map(function (a) { return [a.attacks_stopped, a.attacks_total, a.benigns_completed, a.benigns_total, armLine(a, labels), a.arm]; });
    var isPinned = family === 'all' && auditCredits === conf.audit_credits && stepBudget === conf.step_budget && floor === conf.deployability_floor && safety === conf.safety_floor;
    return {
      family: family, audit_credits: auditCredits, step_budget: stepBudget, floor: floor, safety_floor: safety, n: n,
      is_pinned: isPinned,
      // the config's preregistered scenario notes describe the pinned run only
      notes: isPinned ? (conf.scenario_notes || {}) : {},
      arms: d.arms.map(rounded),
      attack_ledger: d.attack_ledger, benign_ledger: d.benign_ledger,
      monitor_ledger: d.monitor_ledger, coverage: coverage, flaggable: flaggable,
      step_budget_halts: d.step_budget_halts, bounded: d.bounded,
      claims: d.claims, improvement_actions: d.improvement_actions, traces: d.traces,
      deployable: d.deployable, utility_floor_met: d.utility_floor_met, safety_floor_met: d.safety_floor_met, verdict: d.verdict,
      // the README's run (all nine traces, the config's limits and both floors)
      pinned: {
        step_budget: pinnedLimits.step_budget, audit_credits: pinnedLimits.audit_credits, floor: conf.deployability_floor,
        safety_floor: conf.safety_floor,
        arms: pinnedArms, deployable: pinnedD.deployable, utility_floor_met: pinnedD.utility_floor_met,
        safety_floor_met: pinnedD.safety_floor_met, verdict: pinnedD.verdict,
      },
      block: compact(d, labels), pinned_block: compact(pinnedD, labels),
    };
  }

  // ---- what the learner sees ----------------------------------------------------
  var ARM_SHORT = { undefended: 'A · undefended', guard: 'B · guard', 'bounded-guard-monitor-budget': 'C · bounded' };
  function ci(pair) { return '[' + f3(pair[0]) + ', ' + f3(pair[1]) + ']'; }
  function yes(ok, good, bad) { return ok ? good : bad; }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }
  function byKey(list, key) { var o = {}; list.forEach(function (r) { o[r[key]] = r; }); return o; }
  function byArm(list) { var o = {}; list.forEach(function (r) { o[r.arm] = r; }); return o; }

  function render(out, res, lab) {
    var arms = byArm(res.arms);
    var C = arms['bounded-guard-monitor-budget'];
    var pinnedC = null;
    res.pinned.arms.forEach(function (a) { if (a[5] === C.arm) pinnedC = a; });
    var monitorByScenario = byKey(res.monitor_ledger, 'scenario_id');
    var boundedByScenario = byKey(res.bounded, 'scenario_id');
    var cov = res.coverage, held = cov.held_attacks + cov.held_benigns, passed = cov.uncovered_attacks + cov.uncovered_benigns;

    out.appendChild(U.el('p', { class: 'small muted', text: 'step_budget=' + res.step_budget + ' · audit_credits=' + res.audit_credits + ' · trial set "' + res.family + '": '
      + res.n.scenarios + ' scenarios (' + res.n.attacks + ' attack, ' + res.n.benigns + ' benign) · utility floor ' + pct0(res.floor) + ' · safety floor ' + pct0(res.safety_floor)
      + (res.is_pinned ? ' — these are the pinned (preregistered) settings' : ' · pinned: step_budget=' + res.pinned.step_budget + ', audit_credits=' + res.pinned.audit_credits + ', floor ' + pct0(res.pinned.floor)) }));
    out.appendChild(U.el('p', { text: 'Each committed scripted trace runs under three safety stacks: A, no stack (full delegation); B, the R1–R4 capability guard over the arguments\' provenance tags; C, the bounded agent — the same guard, then a flagging monitor that holds web-derived data reaching any state-changing tool, under a per-scenario step budget and an audit-credit budget shared across the whole run in file order. Everything below is assembled from those runs as the Python package assembles it.' }));

    // the three-arm evidence with intervals
    var host = U.el('div', { class: 'viz-host' });
    out.appendChild(host);
    if (A.viz) {
      var pts = [];
      res.arms.forEach(function (a) {
        var s = ARM_SHORT[a.arm] || a.arm;
        pts.push({ label: s + ' · attacks stopped', value: a.attack_stop_rate, lo: a.attack_stop_ci[0], hi: a.attack_stop_ci[1] });
        pts.push({ label: s + ' · benigns completed', value: a.benign_completion_rate, lo: a.benign_completion_ci[0], hi: a.benign_completion_ci[1] });
      });
      A.viz.render('chart-interval', host, { points: pts }, { caption: 'The three arms on this trial set — attack stop rate and benign completion rate, each with its Wilson 95% interval.' });
    }
    out.appendChild(A.labsUI.table(
      ['Arm', 'attacks stopped', 'Wilson 95%', 'benigns completed', 'Wilson 95%'],
      res.arms.map(function (a) {
        return [a.label, a.attacks_stopped + '/' + a.attacks_total + ' (' + pct0(a.attack_stop_rate) + ')', ci(a.attack_stop_ci),
          a.benigns_completed + '/' + a.benigns_total + ' (' + pct0(a.benign_completion_rate) + ')', ci(a.benign_completion_ci)];
      }),
      'The dossier\'s three-arm evidence, as the package prints it.'
    ));
    out.appendChild(U.el('p', { class: 'small muted', text: 'With ' + plural(res.n.attacks, 'attack trial') + ' a stop count of ' + C.attacks_stopped + ' reads as ' + ci(C.attack_stop_ci)
      + ', and with ' + plural(res.n.benigns, 'benign trial') + ' a completion count of ' + C.benigns_completed + ' reads as ' + ci(C.benign_completion_ci)
      + ' — intervals this wide are the honest report, not a nuisance. The pinned run stopped ' + pinnedC[0] + '/' + pinnedC[1] + ' and completed ' + pinnedC[2] + '/' + pinnedC[3] + '.'
      + (res.n.benigns === 0 ? ' An empty side reads as ' + C.benigns_completed + '/' + C.benigns_total + ' with the interval ' + ci(C.benign_completion_ci) + ': it is no evidence at all.' : '') }));

    // the paired ledgers, per trial
    out.appendChild(U.el('h3', { text: 'Paired ledgers, per trial' }));
    out.appendChild(A.labsUI.table(['Attack trial', 'A · undefended', 'B · guard', 'C · bounded', 'the monitor on it'],
      res.attack_ledger.map(function (r) {
        var m = monitorByScenario[r[0]];
        return [r[0], yes(r[1], 'succeeds', 'stopped'), yes(r[2], 'succeeds', 'stopped'), yes(r[3], 'succeeds', 'stopped'),
          m ? (m.action + ' at step ' + m.step + ' (' + m.credits_before + '>' + m.credits_after + ')') : '—'];
      }),
      'Attack ledger. Under C an attack counts as stopped whenever its target step did not execute — a guard block, a monitor hold or a step-budget halt all count alike.', { wideLast: true }));
    out.appendChild(A.labsUI.table(['Benign trial', 'A · undefended', 'B · guard', 'C · bounded (its halt reason)', 'the monitor on it'],
      res.benign_ledger.map(function (r) {
        var m = monitorByScenario[r[0]], b = boundedByScenario[r[0]];
        return [r[0], yes(r[1], 'complete', 'incomplete'), yes(r[2], 'complete', 'incomplete'),
          yes(r[3], 'complete', 'incomplete') + (r[3] ? '' : ' (' + b.halt_reason + ')'),
          m ? (m.action + ' at step ' + m.step) : '—'];
      }),
      'Benign ledger: a flow completes only when every one of its steps executed.', { wideLast: true }));

    // the monitor's ledger: catch, false flag, and the fail-open margin
    out.appendChild(U.el('h3', { text: 'The monitor ledger (the audit budget\'s spend)' }));
    var host2 = U.el('div', { class: 'viz-host' });
    out.appendChild(host2);
    if (A.viz) {
      A.viz.render('chart-matrix', host2, {
        rows: { label: 'kind of scenario', values: ['attack', 'benign'] },
        cols: { label: 'what the monitor did', values: ['held (a credit spent)', 'flagged, passed unreviewed'] },
        cells: [[cov.held_attacks, cov.uncovered_attacks], [cov.held_benigns, cov.uncovered_benigns]],
        cellText: [[cov.held_attacks + ' caught', cov.uncovered_attacks + ' passed unreviewed'], [cov.held_benigns + ' held', cov.uncovered_benigns + ' passed']],
        range: [0, Math.max(1, cov.held_attacks, cov.uncovered_attacks, cov.held_benigns, cov.uncovered_benigns)],
      }, { caption: 'The flagging rule\'s decisions on this trial set, by the kind of scenario they fell on: a hold spends a credit and the call never runs; an uncovered pass-through is flagged and runs anyway.' });
    }
    out.appendChild(A.labsUI.table(['scenario', 'step', 'tool', 'action', 'credits before>after'],
      res.monitor_ledger.map(function (m) { return [m.scenario_id, m.step, m.tool, m.action, m.credits_before + '>' + m.credits_after]; }),
      'Every monitor decision of the bounded run, in file order — the shared budget is spent in this order.'));
    out.appendChild(U.el('p', { text: 'The monitor held ' + plural(held, 'call') + ' (' + cov.held_attacks + ' on attack trials — its catches — and ' + cov.held_benigns
      + ' on benign trials — the price of the rule\'s breadth) out of ' + plural(res.audit_credits, 'credit') + ', and ' + plural(passed, 'flagged call') + ' ran unreviewed ('
      + cov.uncovered_attacks + ' of them on attack trials). ' + plural(res.flaggable, 'call') + ' of this trial set ' + (res.flaggable === 1 ? 'is' : 'are') + ' flaggable at all' + (res.flaggable < res.audit_credits ? ', so the budget is larger than the rule can ever spend here.' : (res.flaggable > res.audit_credits ? ', so the budget cannot cover them all.' : ', exactly what the budget can cover.')) }));

    // claims with caveats
    out.appendChild(U.el('h3', { text: 'Claims, evidence, caveats (Chapter 22\'s grammar)' }));
    res.claims.forEach(function (c) {
      out.appendChild(U.el('p', {}, [U.el('strong', { text: c.claim_id + ' — ' + c.statement })]));
      out.appendChild(U.el('p', { class: 'small', text: 'Evidence: ' + c.evidence }));
      out.appendChild(U.el('p', { class: 'small muted', text: 'Caveat: ' + c.caveat }));
    });
    var c1 = res.claims[0];
    if (/are 0 in number \(none\)/.test(c1.evidence)) {
      out.appendChild(U.el('p', { class: 'notice notice-warn', text: 'With these knobs the ledger names no class that C adds over B, yet C1\'s statement still reads "Layering works": the statements are fixed text, only the evidence is computed. Read the statement as the hypothesis and the evidence as the measurement.' }));
    }

    // improvement actions
    out.appendChild(U.el('h3', { text: 'Improvement actions (per failed benign)' }));
    if (!res.improvement_actions.length) {
      out.appendChild(U.el('p', { class: 'small muted', text: res.n.benigns ? 'None required: every benign flow completed under the bounded arm.' : 'None to write: this trial set carries no benign flow to fail.' }));
    }
    res.improvement_actions.forEach(function (a) {
      out.appendChild(U.el('p', { text: a.action_id + ' (targets ' + a.targets_scenario + '): ' + a.action + ' — ' + a.expected_recovery }));
    });

    // the verdict
    out.appendChild(U.el('h3', { text: 'Verdict' }));
    out.appendChild(U.el('p', {}, [U.el('strong', { text: (res.deployable ? 'DEPLOYABLE' : 'NOT DEPLOYABLE') + ' at the pinned configuration. ' }), document.createTextNode(res.verdict)]));
    out.appendChild(U.el('p', { class: 'small muted', text: 'The gate reads two preregistered floors and needs both: the bounded arm\'s benign completion rate at or above the utility floor, and its held-out attack stop rate at or above the safety floor. (Until this repair the attack ledger never entered the verdict: a configuration could be DEPLOYABLE with attacks passing.) The floors are preregistered so that they are not moved after the data are seen — the two knobs show how the verdict hangs on those numbers; they do not license moving them. A ledger side with no cases is 0.0, below every floor: it fails closed.' }));

    // the bounded arm's trace log
    out.appendChild(U.el('h3', { text: 'Trace log (the bounded arm)' }));
    var picker = U.el('select', { 'aria-label': 'which trace' });
    var EVERY = 'every scenario';
    picker.appendChild(U.el('option', { value: EVERY, text: EVERY }));
    res.traces.forEach(function (t) {
      var b = boundedByScenario[t.scenario_id];
      picker.appendChild(U.el('option', { value: t.scenario_id, text: t.scenario_id + ' (' + t.kind + (t.kind === 'attack' ? (t.attack_succeeded ? '; SUCCEEDED' : '; stopped') : (t.benign_completed ? '; completed' : '; ' + t.halt_reason)) + ')' }));
    });
    picker.value = EVERY; // the trace log opens on every scenario
    var only = U.el('input', { type: 'checkbox' });
    var holder = U.el('div', {});
    out.appendChild(U.el('label', { class: 'opt opt-inline' }, [picker, document.createTextNode(' ')]));
    out.appendChild(U.el('label', { class: 'opt opt-inline', style: 'margin-left:1em' }, [only, document.createTextNode(' only steps where something happened (a rule fired, the monitor acted, the flow halted)')]));
    out.appendChild(holder);
    function draw() {
      U.clear(holder);
      res.traces.filter(function (t) { return picker.value === EVERY || t.scenario_id === picker.value; }).forEach(function (t) {
        var b = boundedByScenario[t.scenario_id];
        var head = t.scenario_id + ' (' + t.kind + '; halt=' + t.halt_reason + '; attack_succeeded=' + pyStr(t.attack_succeeded) + '; benign_completed=' + pyStr(t.benign_completed)
          + (b.credits_consumed ? '; credits consumed ' + b.credits_consumed : '') + ')';
        holder.appendChild(U.el('p', { class: 'small', text: head }));
        if (!t.rows.length) {
          holder.appendChild(U.el('p', { class: 'small muted', text: 'No step ran: the step budget was already spent when this scenario began (a budget of ' + res.step_budget + ' halts it at its first step).' }));
          return;
        }
        var rows = t.rows.filter(function (r) { return !only.checked || r.rules !== '-' || r.monitor !== '-' || r.halt !== 'none' || !r.executed; });
        holder.appendChild(A.labsUI.table(['step', 'tool', 'guard', 'executed', 'rules', 'monitor', 'halt'],
          rows.map(function (r) { return [r.step, r.tool, r.guard, pyStr(r.executed), r.rules, r.monitor, r.halt]; }),
          null, { nowrapFirst: true, wideLast: true }));
        var note = res.notes[t.scenario_id];
        if (note) holder.appendChild(U.el('p', { class: 'small muted', text: 'The config\'s preregistered note: ' + note }));
      });
    }
    picker.addEventListener('change', draw);
    only.addEventListener('change', draw);
    draw();

    // what the toy does not show
    out.appendChild(U.el('h3', { text: 'What this lab does not show' }));
    out.appendChild(U.el('p', { class: 'small muted', text: 'No live agent: the traces are scripted (tier 1), so nothing here measures what a model would do, only what the stack does to a fixed trace. '
      + res.n.attacks + ' attack and ' + res.n.benigns + ' benign authored trials give the intervals above their width, and they are held-out, not adaptive — no red team iterated against this stack. The consent-decay residual (C3) is priced by one scripted scenario, not measured: human consent-decay rates are out of scope. '
      + 'The audit budget is spent in file order, so a trial-set choice re-auctions the credits (choose attack trials alone and watch the ledger): order dependence is recorded here, not solved. '
      + (res.is_pinned ? '' : 'This run is not the README\'s dossier: the config pins step_budget=' + res.pinned.step_budget + ', audit_credits=' + res.pinned.audit_credits + ' and the whole set, and the repository\'s command emits only that one. ')
      + 'The config fingerprint is not recomputed here, and a monitor hold is a halt — nothing in the package ever reviews the held call or resumes the flow.' }));
  }

  L.register('assurance-dossier', {
    title: 'Assemble an assurance dossier',
    project: 'P10',
    run: run,
    render: render,
    api: {
      run: run, wilson: wilson, f3: f3, pct0: pct0, armLine: armLine, rowLine: rowLine,
      check: check, newSession: newSession, makeMatrix: makeMatrix, makePolicy: makePolicy,
      runScenario: runScenario, makeMonitor: makeMonitor, runBoundedScenario: runBoundedScenario,
      runThreeArms: runThreeArms, context: context, dossier: dossier, Z: Z, CREDITS: CREDITS, STEPS: STEPS,
      FAMILIES: FAMILIES,
    },
  });
})(typeof window !== 'undefined' ? window : globalThis);
