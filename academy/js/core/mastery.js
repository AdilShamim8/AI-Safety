/* academy/js/core/mastery.js — the level ladder, a transparent heuristic.
   recognition → recall → application → analysis → independent transfer → research
   competence. A level is ESTABLISHED only with ≥2 correct unhinted attempts at
   that level; application and above also need ≥2 distinct study sessions;
   transfer also needs a DELAYED attempt (≥3 days after first contact); research
   competence is only ever the learner's own capstone rubric assessment. A level
   counts only when every level below it is established. The 0–1 estimate is the
   weighted share of this evidence — a heuristic labelled as such (PEDAGOGY.md
   §2), not a calibrated score. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var DAY = 86400000;
  var M = (A.mastery = A.mastery || {});

  M.LEVELS = ['recognition', 'recall', 'application', 'analysis', 'transfer', 'research'];
  M.LABELS = {
    recognition: 'Recognition', recall: 'Recall', application: 'Application',
    analysis: 'Analysis', transfer: 'Independent transfer', research: 'Research competence',
  };
  M.WEIGHTS = { recognition: 0.1, recall: 0.2, application: 0.25, analysis: 0.2, transfer: 0.2, research: 0.05 };
  M.NEEDED = 2;
  M.DELAY_MS = 3 * DAY;

  function eligible(attempts, level, firstContact, capstone) {
    if (level === 'research') return !!(capstone && capstone.selfAssessedTop === true);
    var hits = attempts.filter(function (a) { return a.correct && !a.hinted && a.level === level; });
    if (hits.length < M.NEEDED) return false;
    if (level === 'recognition' || level === 'recall') return true;
    var sessions = {};
    hits.forEach(function (a) { sessions[a.session || U.localDate(a.at)] = true; });
    if (Object.keys(sessions).length < 2) return false;
    if (level === 'transfer' && firstContact !== undefined) {
      return hits.some(function (a) { return a.at - firstContact >= M.DELAY_MS; });
    }
    return true;
  }

  /* attempts: the learner's attempt records for ONE concept
     ({at, correct, hinted, level}). opts: {capstone: {selfAssessedTop}, rungs}
     rungs: {level → objective item count} for this concept (M.rungs); a rung
     with none is UNMEASURED: never established, never blocking the ladder. */
  M.concept = function (attempts, opts) {
    opts = opts || {};
    var rungs = opts.rungs || null;
    var W_SUM = 0; // the weight of the rungs this concept's bank can evidence
    M.LEVELS.forEach(function (L) {
      if (L !== 'research' && !(rungs && rungs[L] === 0)) W_SUM += M.WEIGHTS[L];
    });
    var SCALE = 0.95 / W_SUM; // the estimate stays the share of the evidence that is reachable
    attempts = (attempts || []).filter(function (a) { return M.LEVELS.indexOf(a.level) >= 0; })
      .slice().sort(function (a, b) { return a.at - b.at; });
    var firstContact = attempts.length ? attempts[0].at : undefined;
    var perLevel = {};
    var established = {};
    var brokenBelow = false; // once a rung is missing, nothing above it counts
    var estimate = 0;
    var unmeasured = [];
    M.LEVELS.forEach(function (L) {
      var hits = attempts.filter(function (a) { return a.correct && !a.hinted && a.level === L; });
      var sessions = {};
      hits.forEach(function (a) { sessions[a.session || U.localDate(a.at)] = true; });
      var el = eligible(attempts, L, firstContact, opts.capstone);
      // a rung the concept's bank has no objective item for is not measured:
      // it never establishes and it does not block the rungs above it
      var none = L !== 'research' && !!(rungs && rungs[L] === 0);
      if (none) unmeasured.push(L);
      perLevel[L] = { correctUnhinted: hits.length, sessions: Object.keys(sessions).length, eligible: el, unmeasured: none };
      established[L] = el && !brokenBelow && !none;
      if (none) return;
      // The estimate is the weighted evidence share at and below the frontier:
      // a level contributes its weight × (clean hits / 2) while every rung below
      // it holds; above a missing rung it contributes nothing. Unmeasured rungs
      // take no weight, so the share is taken over the rungs the bank measures.
      if (!brokenBelow && L !== 'research') {
        estimate += M.WEIGHTS[L] * SCALE * Math.min(1, hits.length / M.NEEDED);
      } else if (!brokenBelow && L === 'research' && established[L]) {
        estimate += M.WEIGHTS[L];
      }
      if (!established[L]) brokenBelow = true;
    });
    var measured = M.LEVELS.filter(function (L) { return L === 'research' || unmeasured.indexOf(L) < 0; });
    var top = 'none';
    M.LEVELS.forEach(function (L) { if (established[L]) top = L; });
    var retained = top !== 'none' && attempts.some(function (a) {
      return a.correct && !a.hinted && a.level === top && a.at - firstContact >= M.DELAY_MS;
    });
    return {
      attempts: attempts.length,
      correct: attempts.filter(function (a) { return a.correct; }).length,
      hinted: attempts.filter(function (a) { return a.hinted; }).length,
      firstContact: firstContact, last: attempts.length ? attempts[attempts.length - 1].at : undefined,
      perLevel: perLevel, established: established, top: top, topLabel: top === 'none' ? 'Not yet established' : M.LABELS[top],
      estimate: U.round(estimate, 3), retained: retained,
      unmeasured: unmeasured, measured: measured.length - 1, // objective rungs the bank can evidence (0–5)
      researchSelfAssessed: !!(opts.capstone && opts.capstone.selfAssessedTop),
    };
  };

  // The rungs a concept's bank can evidence: {level → objective item count}
  // over the index (free text is self-checked and establishes nothing).
  M.rungs = function (index, concept) {
    var out = {};
    M.LEVELS.forEach(function (L) { out[L] = 0; });
    (((index && index.byConcept) || {})[concept] || []).forEach(function (it) {
      if (it.type !== 'free' && M.LEVELS.indexOf(it.level) >= 0 && it.level !== 'research') out[it.level] += 1;
    });
    return out;
  };

  // Aggregate the learner's log by concept.
  M.byConcept = function (log) {
    var out = {};
    (log || []).forEach(function (a) {
      (out[a.concept] = out[a.concept] || []).push(a);
    });
    return out;
  };

  M.summary = function (log, opts) {
    // opts.capstone: {selfAssessedTop} — the only source of the research level;
    // opts.rungsFor(concept) → the concept's rungs (M.rungs), so the ladder runs
    // over the rungs the bank can evidence
    opts = opts || {};
    var grouped = M.byConcept(log);
    var concepts = Object.keys(grouped).map(function (c) {
      var o = {};
      Object.keys(opts).forEach(function (k) { o[k] = opts[k]; });
      if (opts.rungsFor) o.rungs = opts.rungsFor(c);
      var r = M.concept(grouped[c], o);
      r.concept = c;
      return r;
    });
    var counts = { none: 0 };
    M.LEVELS.forEach(function (L) { counts[L] = 0; });
    var est = 0;
    concepts.forEach(function (c) { counts[c.top] += 1; est += c.estimate; });
    return {
      concepts: concepts, counts: counts,
      meanEstimate: concepts.length ? U.round(est / concepts.length, 3) : 0,
      attempts: (log || []).length,
    };
  };

  // The weakest concepts first — the Practice Arena's queue, and the one
  // remediation reads: low estimate first, then fewest attempts, then name.
  M.weakest = function (summary, n) {
    return summary.concepts.slice().sort(function (a, b) {
      return a.estimate - b.estimate || a.attempts - b.attempts || (a.concept < b.concept ? -1 : 1);
    }).slice(0, n || 5);
  };

  /* Day progress is determined by demonstrated performance, never time spent:
       introduced – the lesson was opened
       practised  – ≥ 4 of the day's items attempted unhinted
       assessed   – an assessment was completed (score kept with its mode)
       complete   – assessment passed AND the day's artifact submitted
     Modes change depth and workload, never the label: the mode is recorded. */
  M.DAY_ORDER = ['not-started', 'introduced', 'practised', 'assessed', 'complete'];
  M.dayStatus = function (state, day, dayItemIds) {
    var d = state.days[day];
    if (!d || !d.introducedAt) return 'not-started';
    if (d.completedAt) return 'complete';
    if (d.assessment && d.assessment.completedAt) return 'assessed';
    var ids = {};
    (dayItemIds || []).forEach(function (i) { ids[i] = true; });
    var tried = {};
    state.log.forEach(function (a) {
      if (ids[a.itemId] && a.correct && !a.hinted) tried[a.itemId] = true;
    });
    if (Object.keys(tried).length >= 4) return 'practised';
    return 'introduced';
  };
  M.dayPassed = function (state, day) {
    var d = state.days[day];
    return !!(d && d.assessment && d.assessment.completedAt && d.assessment.passed);
  };
})(typeof window !== 'undefined' ? window : globalThis);
