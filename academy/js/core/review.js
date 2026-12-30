/* academy/js/core/review.js — the spaced-review queue and the practice
   sessions. The queue is the scheduler's (due items, most overdue first,
   interleaved by day and concept); this module resolves item ids to their
   banks (banks load lazily), skips ids whose bank is not on disk (counted,
   never silently), closes open remediation entries when the assigned item
   is answered clean, and builds practice sessions from weakest skills. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var RV = (A.review = A.review || {});

  // "d05-x-1" → "day-05", "diag-a-1" → "diagnostic"; null when unknown
  RV.dayOf = function (itemId) {
    var m = /^d(\d\d)-/.exec(itemId);
    if (m) return 'day-' + m[1];
    return /^diag-/.test(itemId) ? 'diagnostic' : null;
  };

  RV.entries = function (states) {
    var out = [];
    Object.keys(states || {}).forEach(function (id) {
      out.push({ id: id, state: states[id], day: RV.dayOf(id) });
    });
    return out;
  };

  // Due entries (scheduler order), each with its overdue time in days.
  RV.due = function (states, now) {
    now = now || Date.now();
    return A.scheduler.queue(RV.entries(states), now).map(function (e) {
      return { id: e.id, state: e.state, day: e.day, overdueDays: Math.max(0, Math.round((now - e.state.due) / 86400000)) };
    });
  };

  // Resolve a list of ids to items, loading the banks they live in.
  // Resolves {items: [{item, state, overdueDays}], missing: [ids]}.
  RV.resolve = function (due) {
    var keys = {};
    due.forEach(function (e) { if (e.day) keys['bank.' + e.day] = true; });
    return A.loadKeys(Object.keys(keys)).then(function () {
      var idx = A.activity.index(), out = [], missing = [];
      due.forEach(function (e) {
        var it = idx.items[e.id];
        if (it) out.push({ item: it, state: e.state, overdueDays: e.overdueDays }); else missing.push(e.id);
      });
      return { items: out, missing: missing };
    }, function () { return { items: [], missing: due.map(function (e) { return e.id; }) }; });
  };

  // An assigned remediation item answered clean closes the entries that assigned it.
  RV.resolveRemediation = function (itemId) {
    A.store.update(function (s) {
      s.remediation.forEach(function (r) {
        if (!r.resolvedAt && (r.assigned || []).indexOf(itemId) >= 0) r.resolvedAt = Date.now();
      });
    });
  };

  RV.open = function () { return A.store.get().remediation.filter(function (r) { return !r.resolvedAt; }); };

  // A practice session over targets [{concept, level}] — least recently
  // practised first; the caller resolves and renders.
  RV.practice = function (index, targets, n, states, exclude) {
    var pool = A.select.practiceQueue(index, targets, { exclude: exclude || A.activity.heldOut(), states: states || A.store.get().items, perTarget: Math.max(1, Math.ceil((n || 10) / Math.max(1, targets.length))) });
    return pool.slice(0, n || 10);
  };

  // Weakest-skill targets from the learner's own log: the lowest estimates first.
  RV.weakestTargets = function (log, n) {
    // the ladder over the rungs each bank can evidence, so a concept with no
    // recognition item is not "weakest" for ever (before: 70 concepts were)
    var summary = A.mastery.summary(log, { rungsFor: function (c) { return A.mastery.rungs(A.activity.index(), c); } });
    return A.mastery.weakest(summary, n || 5).map(function (c) { return { concept: c.concept, level: 'recall' }; });
  };

  // The five paired-concept families of PEDAGOGY.md row 6 — mixed sets once
  // the foundations are in, so the learner must discriminate between
  // neighbours and not only recall each one. A set ALTERNATES the two sides
  // (a, b, a, b…) and, per concept, takes the items the learner has seen
  // least. The evidence for interleaving is from mathematics problem
  // solving and is not transferred as an effect size to this material.
  RV.FAMILIES = [
    { id: 'calibration-shift', label: 'Calibration × distribution shift',
      a: ['calibration-metrics', 'selective-prediction'], b: ['shift-taxonomy', 'shift-calibration-abstention'] },
    { id: 'threat-evaluation', label: 'Threat modeling × evaluation design',
      a: ['threat-hypothesis', 'causal-pathway'], b: ['construct-validity', 'preregistration'] },
    { id: 'hacking-oversight', label: 'Reward hacking × oversight',
      a: ['proxy-objective', 'goodhart-gap'], b: ['oversight-gap', 'committee-correlated-error'] },
    { id: 'interp-causal', label: 'Interpretability × causal reasoning',
      a: ['features-linear-representation', 'mediation-framing'], b: ['faithfulness-measurement', 'cot-faithfulness'] },
    { id: 'security-assurance', label: 'Security controls × assurance',
      a: ['owasp-llm-top10', 'prompt-injection'], b: ['safety-case-form', 'standards-map'] },
  ];
  RV.family = function (id) { for (var i = 0; i < RV.FAMILIES.length; i++) if (RV.FAMILIES[i].id === id) return RV.FAMILIES[i]; return null; };
  // A mixed set for one family: at most n items, alternating its two sides.
  RV.familyQueue = function (index, family, n, states, rng, exclude) {
    var f = typeof family === 'string' ? RV.family(family) : family;
    if (!f) return [];
    exclude = exclude || A.activity.heldOut(); // a form's own items stay out of a mixed set
    n = n === undefined || n === null ? 10 : n; // n = 0 is a request for nothing, not unset
    if (n <= 0) return [];
    var half = Math.max(1, Math.ceil(n / 2));
    function side(concepts) {
      var per = Math.max(1, Math.ceil(half / Math.max(1, concepts.length)));
      return A.select.practiceQueue(index, concepts.map(function (c) { return { concept: c, level: 'recall' }; }), { exclude: exclude, states: states, perTarget: per, rng: rng, anyLevel: true });
    }
    var qa = side(f.a), qb = side(f.b), out = [], i;
    for (i = 0; i < Math.max(qa.length, qb.length); i++) {
      if (qa[i]) out.push(qa[i]);
      if (qb[i]) out.push(qb[i]);
    }
    return out.slice(0, n);
  };

  // Changing the intervals re-validates them; invalid input is refused, never applied.
  RV.setIntervals = function (list) {
    if (!A.scheduler.validateIntervals(list)) return false;
    A.store.update(function (s) { s.settings.intervals = list.slice(); });
    return true;
  };
})(typeof window !== 'undefined' ? window : globalThis);
