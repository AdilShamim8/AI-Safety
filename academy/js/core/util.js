/* academy/js/core/util.js — small dependency-free helpers used by every module.
   Classic script: attaches to window.Academy (Node tests attach it to a sandbox). */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = (A.util = A.util || {});

  U.DAY_MS = 86400000;

  // Deterministic PRNG (mulberry32): every adaptive choice that must be
  // reproducible in a test takes an rng seeded from the state.
  U.mulberry32 = function (seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  U.hashString = function (s) {
    // FNV-1a 32-bit → a stable seed from any string id
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  };

  U.sum = function (xs) { return xs.reduce(function (a, b) { return a + b; }, 0); };
  U.mean = function (xs) { return xs.length ? U.sum(xs) / xs.length : 0; };
  U.clamp = function (x, lo, hi) { return Math.max(lo, Math.min(hi, x)); };
  U.round = function (x, d) { var m = Math.pow(10, d || 0); return Math.round(x * m) / m; };

  // Wilson score interval for a binomial proportion — the same statistic the
  // repository's evaluation.metrics and control_protocol packages use.
  U.wilson = function (k, n, z) {
    if (!n) return [0, 1];
    z = z || 1.959963984540054;
    var p = k / n;
    var denom = 1 + (z * z) / n;
    var centre = (p + (z * z) / (2 * n)) / denom;
    var half = (z * Math.sqrt((p * (1 - p)) / n + (z * z) / (4 * n * n))) / denom;
    // rounded to 6 places: matches the package's printed interval and hides
    // floating-point dust at the boundaries (10/10 -> exactly 1, not 0.99999…)
    return [U.round(Math.max(0, centre - half), 6), U.round(Math.min(1, centre + half), 6)];
  };

  U.fmtPct = function (x, d) { return U.round(x * 100, d === undefined ? 0 : d) + '%'; };
  U.fmtNum = function (x, d) { return String(U.round(x, d === undefined ? 2 : d)); };
  U.fmtMinutes = function (m) {
    if (m < 60) return m + ' min';
    var h = Math.floor(m / 60);
    return (h + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '')).trim();
  };

  // Local calendar date (YYYY-MM-DD) and ISO timestamp helpers. Sessions are
  // local calendar days of activity; review due dates are absolute instants
  // measured from each actual review (never calendar dates of the path).
  U.localDate = function (ts) {
    var d = new Date(ts === undefined ? Date.now() : ts);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  };
  U.today = function () { return U.localDate(Date.now()); };
  U.fmtDate = function (ts) {
    if (!ts) return '—';
    return new Date(ts).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };
  U.fmtDateTime = function (ts) {
    if (!ts) return '—';
    return new Date(ts).toLocaleString(undefined, {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
    });
  };
  // Human "due" phrasing: overdue, today, or in N days.
  U.fmtDue = function (due, now) {
    if (!due) return 'not scheduled';
    now = now === undefined ? Date.now() : now;
    var ms = due - now;
    if (ms <= 0) return 'due now';
    var days = Math.ceil(ms / U.DAY_MS);
    if (days === 1) return 'due within a day';
    return 'due in ' + days + ' days';
  };

  // Text normalisation for short-answer matching: case, diacritics, internal
  // whitespace and punctuation are ignored. Used ONLY for `short` items whose
  // accept-list is enumerable — never to judge meaning (see PEDAGOGY.md).
  U.normalize = function (s) {
    return String(s === undefined || s === null ? '' : s)
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .replace(/\s+/g, ' ');
  };
  // Damerau-Levenshtein (optimal string alignment): substitutions, insertions,
  // deletions and TRANSPOSITIONS of two adjacent characters each cost one, so a
  // common human typo ("modle") is one edit, not two.
  U.levenshtein = function (a, b) {
    a = U.normalize(a);
    b = U.normalize(b);
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    var n = a.length, m = b.length;
    var d = [];
    for (var i = 0; i <= n; i++) { d[i] = [i]; }
    for (var k = 0; k <= m; k++) { d[0][k] = k; }
    for (var ii = 1; ii <= n; ii++) {
      for (var jj = 1; jj <= m; jj++) {
        var cost = a[ii - 1] === b[jj - 1] ? 0 : 1;
        var best = Math.min(d[ii - 1][jj] + 1, d[ii][jj - 1] + 1, d[ii - 1][jj - 1] + cost);
        if (ii > 1 && jj > 1 && a[ii - 1] === b[jj - 2] && a[ii - 2] === b[jj - 1]) {
          best = Math.min(best, d[ii - 2][jj - 2] + 1);
        }
        d[ii][jj] = best;
      }
    }
    return d[n][m];
  };

  U.escape = function (s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  };
  // (U.inline is defined with the repository-link helper above)
  U.paragraphs = function (s) {
    return String(s || '').split(/\n\s*\n/).map(function (p) {
      return '<p>' + U.inline(p).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  };
  // A repository file by path relative to academy/ ("../chapters/.../README.md"):
  // a relative link when the app runs from file:// (the file is right there),
  // A repository file's URL from a repo-relative path.
  //   file://            → a relative path from academy/, so the link works offline
  //   online, .md        → the rendered file on the deploying fork's GitHub
  //   online, anything else → the file as the site serves it (yaml, json, images)
  // Never an external URL, never "academy/academy/…". The base is read from the
  // Pages host when it is <owner>.github.io/<repo> (a fork routes to its own
  // files); otherwise from the configured default (academy/js/config.js), which
  // a fork with its own domain edits once. An explicit override (Academy.repoBase)
  // wins.
  U.repoBaseFor = function (pageUrl) {
    if (A.repoBase) return A.repoBase;
    var m = /^https?:\/\/([A-Za-z0-9-]+)\.github\.io\/([^\/?#]+)/i.exec(String(pageUrl || ''));
    var cfg = A.repo || { owner: 'AdilShamim8', repo: 'AI-Safety' };
    if (m) return 'https://github.com/' + m[1].toLowerCase() + '/' + m[2] + '/blob/HEAD/';
    return 'https://github.com/' + cfg.owner + '/' + cfg.repo + '/blob/HEAD/';
  };
  U.repoBase = function () { return U.repoBaseFor((typeof location !== 'undefined' && location.href) || ''); };
  U.isOffline = function () { return (typeof location !== 'undefined' && location.protocol) === 'file:'; };
  U.repoPath = function (rel) {
    // repo-relative: leading ../ and / are stripped
    return String(rel == null ? '' : rel).replace(/^(\.\.\/)+/, '').replace(/^\/+/, '');
  };
  U.repoUrl = function (rel) {
    var s = String(rel == null ? '' : rel);
    if (/^(https?:|mailto:|#)/i.test(s)) return s; // external, mail, an in-app route
    var path = U.repoPath(s);
    var cut = path.indexOf('#'), file = cut < 0 ? path : path.slice(0, cut), frag = cut < 0 ? '' : path.slice(cut);
    var here = /^academy\//i.test(file); // a file of this very directory: never doubled
    var local = (here ? file.slice(8) : '../' + file) + frag;
    if (U.isOffline()) return local;
    return /\.md$/i.test(file) ? U.repoBase() + file + frag : local;
  };
  // Markdown links in authored data render as links (the data is the
  // repository's own prose); a target is a repo-relative path, an in-app
  // route, mail, or an absolute http(s) URL — nothing else.
  U.LINK = /\[([^\]]+)\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g;
  U.inline = function (s) {
    var t = U.escape(s);
    t = t.replace(/`([^`]+)`/g, function (_, c) { return '<code>' + c + '</code>'; });
    t = t.replace(/\*\*([^*]+)\*\*/g, function (_, b) { return '<strong>' + b + '</strong>'; });
    t = t.replace(U.LINK, function (whole, label, href) {
      // a repository-relative path, an in-app route, mail or an absolute http(s) URL:
      // any other scheme (javascript:, data:, vbscript:, …) is shown as plain text
      var scheme = /^[a-z][a-z0-9+.-]*:/i.exec(href);
      var safe = /^(https?:\/\/|mailto:|#[\/]|[A-Za-z0-9_.\/-]+)/.test(href) && (!scheme || /^https?:$|^mailto:$/i.test(scheme[0]));
      if (!safe) return label; // shown as plain text, never as a link
      return '<a href="' + U.repoUrl(href) + '">' + label + '</a>';
    });
    return t;
  };
  U.byid = function (id) { return document.getElementById(id); };
  /* A scroller for a table or figure wider than its column: focusable, so a keyboard can
     scroll it (WCAG 2.1.1), and named, so a screen reader says what scrolls (S18). */
  U.tabwrap = function (label) {
    return U.el('div', { class: 'tabwrap', tabindex: '0', role: 'region', 'aria-label': label || 'Data table' });
  };
  U.el = function (tag, attrs, children) {
    var e = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === undefined || v === null || v === false) return;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, '');
      else e.setAttribute(k, String(v));
    });
    (Array.isArray(children) ? children : [children]).forEach(function (c) {
      if (c === undefined || c === null || c === false) return;
      e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return e;
  };
  U.clear = function (node) { while (node && node.firstChild) node.removeChild(node.firstChild); };
  U.debounce = function (fn, ms) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms);
    };
  };
  U.shuffle = function (xs, rng) {
    var a = xs.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  U.uid = function () {
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  };
})(typeof window !== 'undefined' ? window : globalThis);
