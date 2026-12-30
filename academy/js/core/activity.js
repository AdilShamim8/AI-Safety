/* academy/js/core/activity.js — answering one item, end to end: grade →
   schedule → log → remediation. One code path for the lesson player, the
   Practice Arena, the Review Center and checkpoints, so progress means the same
   thing everywhere and nothing is recorded that did not happen. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var ACT = (A.activity = A.activity || {});

  // The item index over every bank loaded so far (lessons load lazily).
  ACT.index = function () {
    var banks = {};
    Object.keys(A.data).forEach(function (k) {
      if (k.indexOf('bank.') === 0) banks[k.slice(5)] = A.data[k];
    });
    ACT._index = A.select.index(banks);
    return ACT._index;
  };
  ACT.item = function (id) { return ACT.index().items[id]; };

  // Items a form owns: a day's assessment items until that assessment is
  // passed, and a checkpoint's items always. Practice, family sets, the
  // cumulative draw and remediation never hand them out, so a pass means the
  // form was met, not a rehearsed item (before the repair, Days 01, 05, 08, 12
  // and 21 practised their own assessment items with their answers).
  ACT.heldOut = function () {
    var s = A.store.get(), out = {};
    Object.keys(A.data).forEach(function (k) {
      if (k.indexOf('lesson.') === 0) {
        var day = k.slice(7), d = s.days[day];
        if (d && d.assessment && d.assessment.passed) return;
        (A.data[k].blocks || []).forEach(function (b) {
          if (b.type === 'assess') (b.items || []).forEach(function (id) { out[id] = true; });
        });
      } else if (k.indexOf('checkpoint.') === 0) {
        // a checkpoint's items are never practised, before or after it is
        // taken: a retaken checkpoint has to stay a fair instrument too
        (A.data[k].sections || []).forEach(function (sec) { (sec.items || []).forEach(function (id) { out[id] = true; }); });
      } else if (k === 'bank.diagnostic') {
        // the diagnostic routes learners; its items never become practice
        (A.data[k].items || []).forEach(function (it) { if (it && it.id) out[it.id] = true; });
      }
    });
    return out;
  };

  // Items the learner has met in an assessment or in the remediation that
  // follows one (their answers were shown): a fresh form never draws these.
  ACT.assessmentSeen = function () {
    var out = {};
    (A.store.get().log || []).forEach(function (a) {
      if (a && (a.source === 'assess' || a.source === 'remediation')) out[a.itemId] = true;
    });
    return out;
  };

  /* Answer an item.
     opts: {source, hinted, uncertain, mode, now, markIntroduces: dayId}
     returns {grade, outcome, state, remediation} — never throws on a bad answer. */
  ACT.answer = function (itemId, item, response, opts) {
    opts = opts || {};
    var now = opts.now || Date.now();
    var grade = A.grading.grade(item, response);
    var st = A.store.get();
    var prev = st.items[itemId] || A.scheduler.state0();
    var outcome;
    if (grade.selfAssessed) outcome = 'self';
    else if (!grade.correct) outcome = 'wrong';
    else if (opts.uncertain) outcome = 'uncertain';
    else outcome = 'correct';
    var next = outcome === 'self' ? prev : A.scheduler.apply(prev, outcome, !!opts.hinted, now, st.settings.intervals);
    var entry = {
      itemId: itemId, concept: item.concept, level: item.level, correct: grade.selfAssessed ? null : !!grade.correct,
      hinted: !!opts.hinted, uncertain: !!opts.uncertain, at: now, session: U.localDate(now),
      source: outcome === 'self' ? (opts.source || 'explanation') : (opts.source || 'lesson'), self: outcome === 'self', mode: st.settings.mode, day: item.day || (/^d\d\d-/.test(itemId) ? 'day-' + itemId.slice(1, 3) : undefined),
      difficulty: item.difficulty,
    };
    // the actual answer, stored before any feedback is shown
    if (response !== undefined && response !== null) {
      entry.response = grade.selfAssessed ? { text: String(response).slice(0, 4000) } : response;
    }
    var remediation = null;
    if (outcome === 'wrong' && item.concept) {
      var idx = ACT.index();
      // never hand back an item another open remediation already assigned
      var used = {};
      st.remediation.forEach(function (r) { if (!r.resolvedAt) (r.assigned || []).forEach(function (id) { used[id] = true; }); });
      var other = A.select.remediation(idx, item, { states: st.items, exclude: used });
      remediation = { concept: item.concept, level: item.level, failedItem: itemId, at: now, assigned: other ? [other.id] : [], resolvedAt: null, day: item.day || null };
    }
    A.store.update(function (s) {
      if (outcome !== 'self') s.items[itemId] = next;
      else s.explanations[itemId] = Object.assign({ submittedAt: now, mode: st.settings.mode, ungraded: true }, opts.payload || {});
      if (opts.markIntroduces) {
        var d = s.days[opts.markIntroduces] || (s.days[opts.markIntroduces] = {});
        if (!d.introducedAt) d.introducedAt = now;
      }
      s.log.push(entry);
      if (remediation) s.remediation.push(remediation);
    });
    return { grade: grade, outcome: outcome, state: next, remediation: remediation, entry: entry };
  };

  // Self-assessed rubric scoring (free text): the learner ticks the essentials
  // they believe their answer contains. Recorded as what it is — a self check.
  ACT.selfAssess = function (key, kind, payload, opts) {
    opts = opts || {};
    var now = opts.now || Date.now();
    var mode = A.store.get().settings.mode;
    A.store.update(function (s) {
      if (kind === 'explanation') {
        s.explanations[key] = Object.assign({ submittedAt: now, mode: mode }, payload);
        s.log.push({ itemId: key, concept: payload.concept || null, level: 'recall', correct: null, hinted: false, at: now, session: U.localDate(now), source: 'explanation', mode: mode, self: true });
      } else {
        s.artifacts[key] = Object.assign({ submittedAt: now, mode: mode }, payload);
      }
    });
  };

  // Score a set of results. One result per item counts — the first; a second
  // save of the same item, a double click, a repeated example never do.
  // `expected` names the items the form required: then every one of them must
  // have been answered for the set to be complete, and the objective
  // denominator is the objective items among them — never the number of
  // answers that happened to arrive. Free text is required and never scored
  // (on the baseline Day 04 passed after one correct objective answer and
  // repeated saves of one free answer).
  ACT.scoreSet = function (results, expected) {
    var byId = {};
    (results || []).forEach(function (r) { if (r && r.entry && r.entry.itemId && !byId[r.entry.itemId]) byId[r.entry.itemId] = r; });
    var list = Object.keys(byId).map(function (k) { return byId[k]; });
    var objective = list.filter(function (r) { return !r.grade.selfAssessed; });
    var ids = expected ? expected.slice() : list.map(function (r) { return r.entry.itemId; });
    var missing = ids.filter(function (id) { return !byId[id]; });
    var expectedObjective = expected ? ids.filter(function (id) { return !byId[id] || !byId[id].grade.selfAssessed; }) : null;
    var clean = 0;
    objective.forEach(function (r) { if (r.outcome === 'correct' && !(r.entry && r.entry.hinted)) clean += 1; });
    return {
      correct: objective.filter(function (r) { return r.grade.correct; }).length,
      of: expectedObjective ? expectedObjective.length : objective.length,
      // clean = correct without a hint and without "not sure": what mastery counts
      clean: clean,
      missing: missing,
      selfAssessed: list.length - objective.length,
      duplicates: (results || []).length - list.length
    };
  };

  // The day's assessment gate: passed when the clean (unhinted, not-uncertain)
  // fraction meets passFraction over the full intended denominator — hints
  // and "not sure" never count as mastery, an unanswered required item fails
  // the set, and a failed retake revokes a day's completion (the previous
  // pass stays in the history, dated, never silently beside a failure).
  ACT.recordAssessment = function (day, results, passFraction, opts) {
    opts = opts || {};
    if (opts.expected) {
      var seen = {};
      opts.expected.forEach(function (id) {
        if (seen[id]) throw new Error('academy: the assessment lists item ' + id + ' twice');
        seen[id] = true;
      });
    }
    var sc = ACT.scoreSet(results, opts.expected || null);
    var passed = sc.of > 0 && sc.missing.length === 0 && sc.clean / sc.of >= passFraction;
    var failedConcepts = {};
    (results || []).forEach(function (r) { if (r && r.outcome === 'wrong' && r.entry) failedConcepts[r.entry.concept] = true; });
    var record = { correct: sc.correct, clean: sc.clean, of: sc.of, selfAssessed: sc.selfAssessed, passed: passed, completedAt: opts.now || Date.now(), mode: A.store.get().settings.mode, passFraction: passFraction };
    A.store.update(function (s) {
      var d = s.days[day] || (s.days[day] = {});
      d.introducedAt = d.introducedAt || record.completedAt;
      if (d.assessment) d.assessmentHistory = (d.assessmentHistory || []).concat([{ clean: d.assessment.clean, of: d.assessment.of, passed: !!d.assessment.passed, completedAt: d.assessment.completedAt, mode: d.assessment.mode }]);
      d.assessment = record;
      if (!passed && d.completedAt) { d.completedRevokedAt = record.completedAt; delete d.completedAt; }
    });
    return { record: record, failedConcepts: Object.keys(failedConcepts), missing: sc.missing };
  };

  ACT.completeDay = function (day) {
    var s = A.store.get();
    var d = s.days[day] || {};
    if (!(d.assessment && d.assessment.passed && s.artifacts[day])) return false;
    A.store.update(function (st) { st.days[day].completedAt = Date.now(); });
    return true;
  };

  // Remediation queue for a day's failed concepts: a different item per failure.
  ACT.remediationFor = function (failedItems) {
    var idx = ACT.index(), st = A.store.get(), out = [], used = {};
    failedItems.forEach(function (it) {
      var other = A.select.remediation(idx, it, { states: st.items, exclude: Object.assign({}, used, ACT.heldOut()) });
      if (other) { used[other.id] = true; out.push(other); }
    });
    return out;
  };
})(typeof window !== 'undefined' ? window : globalThis);
