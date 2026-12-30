/* academy/js/core/grading.js — item grading. Objective types are graded exactly;
   free text is NEVER graded by keyword matching: `free` items are self-assessed
   against their essentials, and `short` items are used only where the acceptable
   answers are a small enumerable set (PEDAGOGY.md §4). */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var G = (A.grading = A.grading || {});

  // Normalized comparison with a strict, documented typo tolerance: an
  // accepted answer of ≥ 8 normalized characters may differ by ONE edit
  // (Levenshtein ≤ 1). Anything shorter must match exactly.
  G.TYPO_MIN_LEN = 8;
  G.shortMatch = function (response, accepted) {
    var r = U.normalize(response);
    if (!r) return { match: false };
    for (var i = 0; i < accepted.length; i++) {
      var a = U.normalize(accepted[i]);
      if (r === a) return { match: true, typo: false, accepted: a };
      if (r.length >= G.TYPO_MIN_LEN && a.length >= G.TYPO_MIN_LEN && U.levenshtein(r, a) <= 1) {
        return { match: true, typo: true, accepted: a };
      }
    }
    return { match: false };
  };

  // ---- options by id, never by position (repair, session 17) ------------------
  // A stable id for an option: the item's id and a digest of the option's text,
  // so the id survives a reordering of the options (the authored data was
  // rotated into a spread and the widget shuffles on every attempt) and a
  // response always names the option the learner chose. An export written
  // before the repair holds authored positions; those are still read.
  var POSITIONAL_OPTION = /\b(all|none|both|neither)\b.{0,40}\b(above|these)\b|\b(both|either)\s+[A-D]\b/i;
  // (letters case-sensitively: "answers a different question" and a chapter
  // citation such as "solutions 7.1(d)" are not references to options)
  var POSITIONAL_REFERENCE = /\b(options?|choices?|answers?)\s+[A-D1-4]\b|\b[A-D]\s*(and|or)\s*[A-D]\b|\b(?<!no )(first|second|third|last|fourth)\s+option\b|\bOptions?\s+[a-d]\b|\boptions\s+[a-d]\b/;
  function digest(str) {
    var h = 2166136261, s = String(str == null ? '' : str).trim().toLowerCase();
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h.toString(36);
  }
  G.cidOf = function (item, i) {
    var c = item.choices[i];
    if (!c.cid) c.cid = (item.id || 'q') + '.' + digest(c.text);
    return c.cid;
  };
  // The authored position an option id names; a legacy number is a position.
  G.toIndex = function (item, response) {
    if (typeof response === 'number') return response;
    for (var i = 0; i < item.choices.length; i++) if (G.cidOf(item, i) === String(response)) return i;
    return -1;
  };
  // An item whose options, or whose own text, refer to positions is shown in
  // its authored order on every attempt: "all of the above" cannot move.
  G.positional = function (item) {
    var texts = item.choices.map(function (c) { return String(c.text == null ? '' : c.text); }).join(' ');
    var own = [item.prompt, item.feedback, item.misconception].concat(item.choices.map(function (c) { return c.why || ''; })).join(' ');
    return POSITIONAL_OPTION.test(texts) || POSITIONAL_REFERENCE.test(own);
  };
  // The order the options are shown in on one attempt: a shuffle seeded by the
  // item's id and the attempt number, so the same attempt lays out the same way
  // (a reload or a mode switch before answering) and the next attempt lays out
  // another. Before the repair 66% of the authored keys sat in the first slot
  // and the widget showed the authored order.
  G.order = function (item, attempt) {
    var n = item.choices.length, idx = [], i, j, t;
    for (i = 0; i < n; i++) idx.push(i);
    if (G.positional(item)) return idx;
    var seed = parseInt(digest(String(item.id) + '#' + (attempt || 1)), 36) % 2147483647;
    if (!seed) seed = 1;
    function next() { seed = (seed * 48271) % 2147483647; return seed; } // Park–Miller, seeded
    for (i = n - 1; i > 0; i--) { j = next() % (i + 1); t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    return idx;
  };

  /* Grade a response.
     mc / code: response = the chosen option's id (a number is read as its
                authored position — an export written before the repair)
     multi:      response = array of chosen option ids (all correct ones, no wrong one)
     tf:         response = boolean
     numeric:    response = number (or numeric string); within tolerance
     short:      response = text; normalized match against the accept list
     free:       response = text → { selfAssessed: true, length } — never a grade */
  G.grade = function (item, response) {
    var t = item.type;
    if (t === 'mc' || t === 'code') {
      var at = G.toIndex(item, response), key = indexOfCorrect(item.choices);
      var ok = !!(item.choices[at] && item.choices[at].correct); // out of range is simply wrong
      return { correct: ok, selfAssessed: false, expected: key, expectedId: key >= 0 ? G.cidOf(item, key) : null, chosen: item.choices[at] ? G.cidOf(item, at) : null };
    }
    if (t === 'multi') {
      // option ids → authored positions (a legacy export holds positions); a
      // sorted copy is compared against the sorted key positions
      var picked = (Array.isArray(response) ? response : []).map(function (r) { return G.toIndex(item, r); });
      response = picked;
      var chosen = picked.slice().sort();
      var expected = item.choices.map(function (c, i) { return c.correct ? i : -1; }).filter(function (i) { return i >= 0; });
      var right = chosen.length === expected.length && chosen.every(function (v, i) { return v === expected[i]; });
      return { correct: right, selfAssessed: false, expected: expected };
    }
    if (t === 'tf') {
      return { correct: response === item.answer, selfAssessed: false, expected: item.answer };
    }
    if (t === 'numeric') {
      // A trailing percent sign is honoured: "7 %" is 0.07, the same quantity
      // expressed the way a person says it. Any other stray character is stripped.
      var n = typeof response === 'number' ? response : parseNumeric(response);
      var within = typeof n === 'number' && !isNaN(n) && Math.abs(n - item.answer) <= (item.tolerance || 0);
      return { correct: within, selfAssessed: false, expected: item.answer };
    }
    if (t === 'short') {
      var m = G.shortMatch(response, item.accept || []);
      return { correct: m.match, selfAssessed: false, typo: !!m.typo, expected: item.accept[0] };
    }
    if (t === 'free') {
      return { correct: null, selfAssessed: true, length: String(response || '').trim().length, empty: !String(response || '').trim() };
    }
    return { correct: false, selfAssessed: false, error: 'unknown item type ' + t };
  };

  // One number, with an optional percent sign (decimals and exponent forms
  // accepted); a unit may follow after a space. Anything else is not an
  // answer: the old parser kept the digits and dropped the rest, so "1/2" was
  // read as 12 and "3 + 4" as 3.
  var NUMBER = /^≈?[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?%?$/;
  function parseNumeric(response) {
    var s = String(response == null ? '' : response).trim();
    if (!s) return NaN;
    var cut = s.search(/\s/);
    var value = cut < 0 ? s : s.slice(0, cut);
    if (cut >= 0 && s.slice(cut).trim() === '%') value += '%'; // "7 %" is a percent
    if (!NUMBER.test(value)) return NaN;
    var n = parseFloat(value.replace(/≈/, ''));
    return /%$/.test(value) && !isNaN(n) ? n / 100 : n;
  }

  function indexOfCorrect(choices) {
    for (var i = 0; i < choices.length; i++) if (choices[i].correct) return i;
    return -1;
  }

  // The answer a learner should see after an attempt, for each type.
  G.answerText = function (item) {
    var t = item.type;
    if (t === 'mc' || t === 'code') { var i = indexOfCorrect(item.choices); return i >= 0 ? item.choices[i].text : ''; }
    if (t === 'multi') return item.choices.filter(function (c) { return c.correct; }).map(function (c) { return c.text; }).join('; ');
    if (t === 'tf') return item.answer ? 'True' : 'False';
    if (t === 'numeric') return String(item.answer) + (item.tolerance ? ' (± ' + item.tolerance + ')' : '') + (item.unit ? ' ' + item.unit : '');
    if (t === 'short') return item.accept[0];
    if (t === 'free') return item.model;
    return '';
  };

  // Did the learner actually give an answer of the right shape?
  G.isAnswered = function (item, response) {
    var t = item.type;
    // an option id the item has (a legacy position is a number)
    if (t === 'mc' || t === 'code') return typeof response === 'number' || G.toIndex(item, response) >= 0;
    if (t === 'multi') return Array.isArray(response) && response.length > 0;
    if (t === 'tf') return typeof response === 'boolean';
    if (t === 'numeric') return response !== undefined && response !== null && !isNaN(parseNumeric(response));
    if (t === 'short' || t === 'free') return String(response || '').trim().length > 0;
    return false;
  };
})(typeof window !== 'undefined' ? window : globalThis);
