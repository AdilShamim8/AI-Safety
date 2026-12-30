/* academy/js/core/store.js — the learner's state: localStorage only, versioned,
   importable and exportable as one JSON file. No network, no account, no
   telemetry (ADR-0005 decision 6). */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;

  var KEY = 'ai-safety-academy';
  var VERSION = 1;
  var DAY_MS = 86400000;

  function defaults(now) {
    now = now || Date.now();
    return {
      version: VERSION,
      created: now,
      updated: now,
      settings: {
        mode: 'standard',            // essential | standard | deep
        intervals: [1, 3, 7, 14, 30], // days; configurable default, never an "optimum"
        dailyGoal: 120,               // minutes the learner aims at; used only for pacing hints
        hints: 'on-request',          // never auto-shown; recorded when used
        reduceMotion: false,
      },
      profile: { diagnostic: null, advisedMode: null },
      days: {},        // dayId -> {status, introducedAt, assessedAt, completedAt, assessment:{...}, blocksSeen:{}, minutes:{}}
      items: {},       // itemId -> scheduler state (see scheduler.js)
      log: [],          // append-only attempt records
      artifacts: {},   // dayId -> {title, text, rubric:{}, submittedAt, mode, assessment?}
      explanations: {},// "<lesson>:<block>:<i>" -> {text, essentials:{}, submittedAt, modelSeen}
      labs: {},        // labId -> {lastParams, runs:[{at, params, summary}]}
      remediation: [], // [{concept, level, failedItem, at, assigned, resolvedAt}]
      checkpoints: {}, // dayId -> {score, of, at, report:{}, mode}
      portfolio: {},   // entryId -> {title, text, at, day, kind}
      sessions: {},     // localDate -> {minutes, items}
      streak: { lastDay: null, count: 0 },
      dismissed: {},
    };
  }

  function memory() {
    return { getItem: function () { return null; }, setItem: function () {}, removeItem: function () {} };
  }
  function backend() {
    try {
      if (typeof localStorage === 'undefined') return memory();
      var probe = '__academy_probe__';
      localStorage.setItem(probe, '1');
      localStorage.removeItem(probe);
      return localStorage;
    } catch (e) {
      return memory(); // private mode / file:// in some browsers / quota: stay usable, warn
    }
  }
  var storage = null;
  var persistent = false; // true once a write round-trips through the backend
  var state = null;
  var listeners = [];

  // Probe the backend once: private mode, quota and some file:// setups throw
  // or silently drop writes. The app stays usable (in memory) but must say so.
  function detect() {
    var probe = '__academy_probe__';
    try {
      storage.setItem(probe, '1');
      var ok = storage.getItem(probe) === '1';
      storage.removeItem(probe);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function migrate(s) {
    // Future schema changes go here, one step per version. v1 is the base.
    if (!s || typeof s !== 'object') throw new Error('academy: state is not an object');
    if (typeof s.version !== 'number' || s.version > VERSION) {
      throw new Error('academy: state version ' + s.version + ' is newer than this app (' + VERSION + ')');
    }
    var d = defaults(s.created || Date.now());
    // shallow-merge known top-level keys so older exports adopt new fields
    Object.keys(d).forEach(function (k) {
      if (s[k] === undefined) s[k] = d[k];
      else if (k === 'settings') {
        Object.keys(d.settings).forEach(function (sk) {
          if (s.settings[sk] === undefined) s.settings[sk] = d.settings[sk];
        });
      }
    });
    s.version = VERSION;
    return s;
  }

  function init(opts) {
    opts = opts || {};
    state = null;
    if (opts.storage) storage = opts.storage; else storage = backend();
    // Probe whatever backend is in use: a test double, private mode, quota.
    persistent = opts.volatile ? false : detect();
    var raw = null;
    try { raw = storage.getItem(KEY); } catch (e) { raw = null; }
    if (raw) {
      try { state = migrate(JSON.parse(raw)); }
      catch (e) { state = null; A.storeError = 'stored state unreadable, starting fresh: ' + e.message; }
    }
    if (!state) state = defaults();
    return state;
  }

  var persistenceListeners = [];
  function save() {
    state.updated = Date.now();
    var was = persistent;
    try {
      storage.setItem(KEY, JSON.stringify(state));
      persistent = storage.getItem(KEY) !== null;
    } catch (e) { persistent = false; }
    // a change in whether saves persist is reported at once, not discovered
    // the next time some page happens to ask
    if (persistent !== was) persistenceListeners.forEach(function (fn) { try { fn(persistent); } catch (e) { /* ignore */ } });
    listeners.forEach(function (fn) { fn(state); });
    return persistent;
  }
  // fn(ok) is called whenever saving starts or stops persisting
  function onPersistence(fn) { persistenceListeners.push(fn); }
  function update(fn) { fn(state); return save(); }
  function get() { return state; }
  function on(fn) { listeners.push(fn); }
  function isPersistent() { return persistent; }

  function exportJSON() {
    // A portable, self-describing file: what the learner did, and the app's own
    // identity so an import can be understood years from now.
    state.updated = Date.now();
    return JSON.stringify(
      { exported: new Date().toISOString(), app: 'ai-safety-academy', version: VERSION, state: state },
      null, 1
    );
  }

  function importJSON(text, opts) {
    opts = opts || {};
    var obj;
    try { obj = JSON.parse(text); } catch (e) { throw new Error('not JSON: ' + e.message); }
    var incoming = obj && obj.app === 'ai-safety-academy' && obj.state ? obj.state : obj;
    if (!incoming || typeof incoming !== 'object' || !incoming.settings || !incoming.log) {
      throw new Error('not an Academy export (expected settings and a log of attempts)');
    }
    incoming = migrate(JSON.parse(JSON.stringify(incoming)));
    if (opts.merge) {
      // merge: keep the union, deduplicating attempts by (item, timestamp) and
      // taking the item scheduler state that was reviewed most recently.
      var seen = {};
      state.log.forEach(function (a) { seen[a.itemId + '@' + a.at] = true; });
      incoming.log.forEach(function (a) {
        var k = a.itemId + '@' + a.at;
        if (!seen[k]) { seen[k] = true; state.log.push(a); }
      });
      state.log.sort(function (a, b) { return a.at - b.at; });
      Object.keys(incoming.items).forEach(function (id) {
        var s = state.items[id], o = incoming.items[id];
        if (!s || (o.last || 0) > (s.last || 0)) state.items[id] = o;
      });
      ['days', 'artifacts', 'explanations', 'labs', 'checkpoints', 'portfolio', 'sessions'].forEach(function (k) {
        Object.keys(incoming[k] || {}).forEach(function (id) {
          if (!state[k][id] || JSON.stringify(incoming[k][id]).length > JSON.stringify(state[k][id]).length) {
            state[k][id] = incoming[k][id];
          }
        });
      });
      if (!state.profile.diagnostic && incoming.profile.diagnostic) state.profile.diagnostic = incoming.profile.diagnostic;
      state.remediation = state.remediation.concat(incoming.remediation || []);
    } else {
      state = incoming;
    }
    return save();
  }

  function reset() {
    var settings = state.settings;
    state = defaults();
    state.settings = settings; // keep the learner's own preferences on reset
    try { storage.removeItem(KEY); } catch (e) { /* memory backend */ }
    return save();
  }

  // Records of activity: one attempt log entry per answer; sessions keyed by
  // local calendar day; the streak counts consecutive days with activity.
  function recordAttempt(entry) {
    return update(function (s) {
      var now = entry.at || Date.now();
      s.log.push(entry);
      var day = U.localDate(now);
      var sess = s.sessions[day] || (s.sessions[day] = { first: now, last: now, items: 0, minutes: 0 });
      sess.last = now;
      sess.items += 1;
      if (s.streak.lastDay !== day) {
        var yesterday = U.localDate(now - DAY_MS);
        s.streak.count = s.streak.lastDay === yesterday ? s.streak.count + 1 : 1;
        s.streak.lastDay = day;
      }
      return now;
    });
  }

  A.store = {
    KEY: KEY, VERSION: VERSION, defaults: defaults, migrate: migrate,
    init: init, get: get, update: update, save: save, on: on, onPersistence: onPersistence, isPersistent: isPersistent,
    exportJSON: exportJSON, importJSON: importJSON, reset: reset, recordAttempt: recordAttempt,
  };
})(typeof window !== 'undefined' ? window : globalThis);
