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

  /* Grade a response.
     mc / code: response = index of the chosen option
     multi:      response = array of chosen indices (all correct ones, no wrong one)
     tf:         response = boolean
     numeric:    response = number (or numeric string); within tolerance
     short:      response = text; normalized match against the accept list
     free:       response = text → { selfAssessed: true, length } — never a grade */
  G.grade = function (item, response) {
    var t = item.type;
    if (t === 'mc' || t === 'code') {
      var ok = !!(item.choices[response] && item.choices[response].correct);
      return { correct: ok, selfAssessed: false, expected: indexOfCorrect(item.choices) };
    }
    if (t === 'multi') {
      var chosen = (Array.isArray(response) ? response : []).slice().sort();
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
    if (t === 'mc' || t === 'code') return typeof response === 'number';
    if (t === 'multi') return Array.isArray(response) && response.length > 0;
    if (t === 'tf') return typeof response === 'boolean';
    if (t === 'numeric') return response !== undefined && response !== null && !isNaN(parseNumeric(response));
    if (t === 'short' || t === 'free') return String(response || '').trim().length > 0;
    return false;
  };
})(typeof window !== 'undefined' ? window : globalThis);
