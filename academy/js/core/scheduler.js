/* academy/js/core/scheduler.js — the spaced-repetition scheduler.
   Intervals are a configurable DEFAULT (1, 3, 7, 14, 30 days), never an
   optimum (PEDAGOGY.md §3; Cepeda et al.: the best interval depends on the
   retention horizon). Every due date is measured from the learner's actual
   review, so no two learners share a queue by calendar. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var DAY = 86400000;
  var S = (A.scheduler = A.scheduler || {});

  S.DEFAULT_INTERVALS = [1, 3, 7, 14, 30];
  S.RETRY_MS = 10 * 60 * 1000; // an error comes back within the same session

  S.state0 = function () {
    return { step: 0, due: null, lapses: 0, last: null, streak: 0, seen: 0, first: null };
  };

  // A brand-new item is not "due" until it has been answered once: the first
  // contact comes from the lesson, never from the review queue.
  S.isNew = function (st) { return !st || !st.seen; };
  S.dueBy = function (st, now) { return !!st && !!st.seen && st.due <= now; };

  S.validateIntervals = function (iv) {
    return !!(Array.isArray(iv) && iv.length >= 1 &&
      iv.every(function (d) { return typeof d === 'number' && d > 0; }) &&
      iv.every(function (d, i) { return i === 0 || d >= iv[i - 1]; }));
  };

  /* Record an outcome and return the next state (never mutates).
     outcome: 'correct' | 'uncertain' | 'wrong'; hinted: a hint was revealed.
     - correct, no hint: the item is scheduled at the current step's interval and
       the step advances (capped at the last interval) — the ladder in action;
     - uncertain or hinted-correct: scheduled at the CURRENT step's interval but
       the step moves back one (earlier review than a clean success would earn);
     - wrong: back to the start of the ladder, due again within the session,
       a lapse recorded (the concept is queued for remediation by the caller).
   */
  S.apply = function (st, outcome, hinted, now, intervals) {
    intervals = S.validateIntervals(intervals) ? intervals : S.DEFAULT_INTERVALS;
    var s = Object.assign({}, st || S.state0());
    var first = s.first === null || s.first === undefined ? now : s.first;
    s.last = now;
    s.seen = (s.seen || 0) + 1;
    var idx = Math.min(Math.max(s.step || 0, 0), intervals.length - 1);
    if (outcome === 'wrong') {
      s.step = 0;
      s.lapses = (s.lapses || 0) + 1;
      s.streak = 0;
      s.due = now + S.RETRY_MS;
      s.lapsed = true;
    } else if (outcome === 'uncertain' || hinted) {
      idx = Math.max(idx - 1, 0);
      s.step = idx;
      s.streak = 0;
      s.due = now + intervals[idx] * DAY;
      s.lapsed = false;
    } else { // correct, unhinted
      s.due = now + intervals[idx] * DAY;
      s.step = Math.min(idx + 1, intervals.length - 1);
      s.streak = (s.streak || 0) + 1;
      s.lapsed = false;
    }
    s.first = first;
    return s;
  };

  // Human description of what comes next, for the review UI.
  S.nextReviewInDays = function (st, intervals) {
    if (S.isNew(st)) return null;
    intervals = S.validateIntervals(intervals) ? intervals : S.DEFAULT_INTERVALS;
    var idx = Math.min(st.step, intervals.length - 1);
    return intervals[idx];
  };

  /* The queue: due items, most overdue first, then interleaved by source day
     so a learner never answers twenty questions on one concept in a row. */
  S.queue = function (entries, now, limit) {
    var due = entries.filter(function (e) { return S.dueBy(e.state, now); });
    due.sort(function (a, b) { return a.state.due - b.state.due; });
    var byDay = {};
    due.forEach(function (e) {
      var k = (e.day || 'x') + '\u0000' + (e.concept || 'x');
      (byDay[k] = byDay[k] || []).push(e);
    });
    var keys = Object.keys(byDay);
    var out = [];
    var i = 0;
    while (out.length < (limit || due.length) && keys.length) {
      var k = keys[i % keys.length];
      if (byDay[k].length) out.push(byDay[k].shift());
      if (!byDay[k].length) keys.splice(i % keys.length, 1);
      i++;
    }
    return out;
  };

  S.summary = function (states, now) {
    var list = Object.keys(states || {}).map(function (id) { return states[id]; });
    var due = list.filter(function (s) { return S.dueBy(s, now); }).length;
    var fresh = list.filter(function (s) { return S.isNew(s); }).length;
    var lapsed = list.filter(function (s) { return s.lapsed; }).length;
    return { total: list.length, due: due, fresh: fresh, lapsed: lapsed };
  };
})(typeof window !== 'undefined' ? window : globalThis);
