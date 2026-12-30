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
        feedbackMs: 900,   // how long the diagnostic's feedback stays before the next question (0 = until Next)
        vizViews: {},      // figure key -> 'chart' | 'table' the learner chose (else the width decides)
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
      tutor: { notes: [] }, // closing notes kept from a tutor, as text ({at, text}); the handout's source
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

  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  var MAPS = ['days', 'items', 'artifacts', 'explanations', 'labs', 'portfolio', 'sessions', 'checkpoints', 'dismissed'];

  // The shape of a state, checked before anything is mutated (an import used
  // to start merging and throw halfway, leaving a half-merged state).
  function validateState(s) {
    if (!isObj(s)) throw new Error('the state is not an object');
    if (typeof s.version !== 'number' || s.version > VERSION) {
      throw new Error('state version ' + s.version + ' is newer than this app (' + VERSION + ')');
    }
    if (!Array.isArray(s.log) || !Array.isArray(s.remediation)) throw new Error('the log and the remediation list must be arrays');
    MAPS.forEach(function (k) {
      if (s[k] === undefined) return;
      if (!isObj(s[k])) throw new Error('"' + k + '" must be an object');
      Object.keys(s[k]).forEach(function (id) { if (!isObj(s[k][id])) throw new Error('"' + k + '.' + id + '" must be an object'); });
    });
    if (!isObj(s.profile)) throw new Error('"profile" must be an object');
    if (s.settings !== undefined) {
      var m = s.settings.mode;
      if (['essential', 'standard', 'deep'].indexOf(m) < 0) throw new Error('the mode must be essential, standard or deep, not ' + m);
      var iv = s.settings.intervals;
      if (!Array.isArray(iv) || !iv.length || iv.some(function (n) { return !(typeof n === 'number' && n > 0); })) {
        throw new Error('the interval table must be a non-empty list of positive day counts');
      }
    }
    s.log.forEach(function (a) {
      if (!isObj(a) || typeof a.itemId !== 'string' || typeof a.at !== 'number') throw new Error('every attempt needs an itemId and a time');
    });
    if (s.tutor !== undefined) {
      // a tutor's closing note is text, never markup; a malformed record
      // refuses the whole file, like every other field
      if (!isObj(s.tutor) || !Array.isArray(s.tutor.notes)) throw new Error('"tutor" must hold a list of notes');
      s.tutor.notes.forEach(function (n) {
        if (!isObj(n) || typeof n.at !== 'number' || typeof n.text !== 'string' || !n.text.trim()) throw new Error('every tutor note needs a time and a text');
        // the limit lives in tutor.js (MAX_NOTE_CHARS); the store reads no later module
        if (n.text.length > 4000) throw new Error('a tutor note is at most 4,000 characters');
      });
    }
    return true;
  }

  function migrate(s) {
    if (!isObj(s)) throw new Error('the state is not an object');
    var v = typeof s.version === 'number' ? s.version : 0;
    if (v > VERSION) throw new Error('state version ' + v + ' is newer than this app (' + VERSION + ')');
    // Future schema changes go here, one step per version. v1 is the base.
    var d = defaults(s.created || Date.now());
    // known top-level keys adopt their defaults so older exports gain new
    // fields (an export from before the interval table shipped has no
    // settings.intervals; it takes the default, it is not refused)
    Object.keys(d).forEach(function (k) {
      if (s[k] === undefined) s[k] = JSON.parse(JSON.stringify(d[k]));
      else if (k === 'settings' && isObj(s.settings)) {
        Object.keys(d.settings).forEach(function (sk) {
          if (s.settings[sk] === undefined) s.settings[sk] = d.settings[sk];
        });
      }
    });
    dedupeLists(s);
    validateState(s);
    s.version = VERSION;
    return s;
  }

  // The first merge concatenated remediation entries and lab runs, and an
  // older export may carry the duplicates: one copy of each stays (a resolved
  // copy counts; identical runs — same time, parameters and summary — are one).
  function remediationKey(r) { return [r.concept, r.level, r.failedItem, r.at].join('|'); }
  function dedupeLists(s) {
    if (Array.isArray(s.remediation)) {
      var kept = {};
      s.remediation.forEach(function (r) {
        if (!isObj(r)) return;
        var k = remediationKey(r), first = kept[k];
        if (!first) kept[k] = r;
        else if (r.resolvedAt && !first.resolvedAt) first.resolvedAt = r.resolvedAt;
      });
      s.remediation = Object.keys(kept).map(function (k) { return kept[k]; });
    }
    if (isObj(s.labs)) Object.keys(s.labs).forEach(function (id) {
      var lab = s.labs[id];
      if (!isObj(lab) || !Array.isArray(lab.runs)) return;
      var seen = {};
      lab.runs = lab.runs.filter(function (run) {
        if (!isObj(run)) return false;
        var k = run.at + '|' + JSON.stringify(run.params || null) + '|' + (run.summary || '');
        if (seen[k]) return false;
        seen[k] = true;
        return true;
      });
    });
  }

  // A stable id for an attempt: itemId@time#n, n counting earlier attempts with
  // the same item and time. Assigned once, the first time a state is saved,
  // and never changed — so two devices that both hold the attempt can agree.
  // (the first form counted only already-stamped entries, so two attempts of
  // one item in the same millisecond collided on one id)
  function stampIds(s) {
    var used = {};
    s.log.forEach(function (a) { if (isObj(a) && a.id) used[a.id] = true; });
    s.log.forEach(function (a) {
      if (!isObj(a) || typeof a.itemId !== 'string' || typeof a.at !== 'number' || a.id) return;
      var base = a.itemId + '@' + a.at, n = 0;
      while (used[base + '#' + n]) n += 1;
      a.id = base + '#' + n;
      used[a.id] = true;
    });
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
    try { var snap = storage.getItem(KEY + '.snapshot'); if (snap) snapshot = snap; } catch (e) { /* ignore */ }
    return state;
  }

  var persistenceListeners = [];
  function save() {
    state.updated = Date.now();
    stampIds(state);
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

  // ---- import: per-field reconciliation by each entry's own timestamp ------
  // (the first merge kept whichever entry serialised to the longer JSON, so a
  // newer, shorter record lost; concatenated the remediation list; ignored a
  // newer diagnostic; validated nothing before mutating.)
  function stampOf(key, e) {
    if (!isObj(e)) return 0;
    if (key === 'days') return Math.max(e.introducedAt || 0, (e.assessment && e.assessment.completedAt) || 0, e.completedAt || 0, e.capstoneRubricAt || 0);
    if (key === 'labs') { var runs = Array.isArray(e.runs) ? e.runs : []; return runs.length ? runs[runs.length - 1].at || 0 : 0; }
    if (key === 'sessions') return e.last || e.first || 0;
    if (key === 'profile') return (e.diagnostic && e.diagnostic.startedAt) || 0;
    return e.submittedAt || e.at || 0;
  }
  function readIncoming(text) {
    var obj;
    try { obj = JSON.parse(text); } catch (e) { throw new Error('not JSON: ' + e.message); }
    // the envelope says which app version wrote the file; a newer app may write
    // fields this one does not read, so the file is refused as a whole
    if (obj && typeof obj.version === 'number' && obj.version > VERSION) {
      throw new Error('file version ' + obj.version + ' is newer than this app (' + VERSION + ')');
    }
    var incoming = obj && obj.app === 'ai-safety-academy' && obj.state ? obj.state : obj;
    if (!incoming || typeof incoming !== 'object' || !incoming.settings || !incoming.log) {
      throw new Error('not an Academy export (expected settings and a log of attempts)');
    }
    incoming = migrate(JSON.parse(JSON.stringify(incoming)));
    stampIds(incoming);
    return incoming;
  }
  function attemptKey(a) { return a.id || a.itemId + '@' + a.at + '#0'; }

  // What an import would do, without touching the state: per field, how many
  // entries the file adds, how many are newer than this browser's, how many
  // are older (this browser keeps its own), and the conflicting ids.
  function previewImport(text, opts) {
    var incoming = readIncoming(text);
    if (!(opts && opts.merge)) {
      return { replace: true, attempts: incoming.log.length, days: Object.keys(incoming.days).length, items: Object.keys(incoming.items).length };
    }
    var out = { replace: false, attempts: 0, fields: {}, conflicts: [] };
    var have = {};
    state.log.forEach(function (a) { have[attemptKey(a)] = true; });
    incoming.log.forEach(function (a) { if (!have[attemptKey(a)]) out.attempts += 1; });
    ['days', 'artifacts', 'explanations', 'labs', 'portfolio', 'sessions', 'checkpoints'].forEach(function (k) {
      var f = { added: 0, newerInFile: 0, olderInFile: 0 };
      Object.keys(incoming[k] || {}).forEach(function (id) {
        var mine = state[k][id];
        if (!mine) { f.added += 1; return; }
        var a = stampOf(k, incoming[k][id]), b = stampOf(k, mine);
        if (a > b) { f.newerInFile += 1; if (out.conflicts.length < 6) out.conflicts.push(k + ':' + id); }
        else if (a < b) f.olderInFile += 1;
      });
      out.fields[k] = f;
    });
    var dg = stampOf('profile', state.profile), df = stampOf('profile', incoming.profile);
    out.diagnostic = !state.profile.diagnostic ? 'added' : df > dg ? 'newerInFile' : df < dg ? 'olderInFile' : 'same';
    out.scheduler = Object.keys(incoming.items).filter(function (id) { return !state.items[id] || (incoming.items[id].last || 0) > (state.items[id].last || 0); }).length;
    out.remediation = (incoming.remediation || []).filter(function (r) { return !state.remediation.some(function (x) { return remediationKey(x) === remediationKey(r); }); }).length;
    return out;
  }

  var WRITING = ['artifacts', 'explanations', 'portfolio']; // the learner's own text
  function writingOf(e) {
    var c = {};
    Object.keys(e).forEach(function (k) { if (k !== 'superseded' && k !== 'submittedAt' && k !== 'at') c[k] = e[k]; });
    return JSON.stringify(c);
  }
  // Two copies of the learner's writing conflict: the copy that stands keeps
  // the other inside it (`superseded`, the last few). Nothing written is
  // dropped; an identical copy is not kept twice.
  function reconcileWriting(stands, other) {
    var kept = JSON.parse(JSON.stringify(stands));
    if (!isObj(other) || writingOf(kept) === writingOf(other)) return kept;
    var older = {};
    Object.keys(other).forEach(function (k) { if (k !== 'superseded') older[k] = other[k]; });
    var list = Array.isArray(kept.superseded) ? kept.superseded : [];
    if (list.some(function (e) { return writingOf(e) === writingOf(older); })) return kept;
    kept.superseded = list.concat([older]).slice(-5);
    return kept;
  }
  // A day's record reconciles field by field: the first contact is the
  // earlier, the assessment the later one, a completion survives a newer
  // assessment unless a later failed retake revoked it, and the seen/minutes
  // maps are unions (the larger value, never a sum: both copies may share a
  // history).
  function reconcileDay(mine, theirs) {
    var out = {};
    var introduced = Math.min(mine.introducedAt || Infinity, theirs.introducedAt || Infinity);
    if (isFinite(introduced)) out.introducedAt = introduced;
    var ma = mine.assessment, ta = theirs.assessment;
    if (ma || ta) out.assessment = (!ma || (ta && (ta.completedAt || 0) > (ma.completedAt || 0))) ? ta : ma;
    var hist = {};
    (mine.assessmentHistory || []).concat(theirs.assessmentHistory || []).forEach(function (h) {
      if (isObj(h)) hist[h.completedAt] = hist[h.completedAt] || h;
    });
    var history = Object.keys(hist).map(function (t) { return hist[t]; }).sort(function (a, b) { return a.completedAt - b.completedAt; });
    if (history.length) out.assessmentHistory = history.slice(-10);
    var done = Math.max(mine.completedAt || 0, theirs.completedAt || 0);
    var revoked = Math.max(mine.completedRevokedAt || 0, theirs.completedRevokedAt || 0);
    if (done > revoked) out.completedAt = done;
    if (revoked && revoked >= done) out.completedRevokedAt = revoked; // shown only while nothing later completed the day
    var rubric = (theirs.capstoneRubricAt || 0) > (mine.capstoneRubricAt || 0) ? theirs : mine;
    if (rubric.capstoneRubricAt) { out.capstoneRubricAt = rubric.capstoneRubricAt; if (rubric.capstoneRubric) out.capstoneRubric = rubric.capstoneRubric; }
    ['blocksSeen', 'minutes'].forEach(function (k) {
      var m = {};
      [mine, theirs].forEach(function (d) {
        Object.keys(d[k] || {}).forEach(function (key) {
          var v = d[k][key];
          if (typeof v === 'number') m[key] = Math.max(m[key] || 0, v);
          else if (v) m[key] = v;
        });
      });
      if (Object.keys(m).length) out[k] = m;
    });
    return out;
  }
  // A session record: earliest start, latest activity, the larger counts.
  function reconcileSession(mine, theirs) {
    var first = Math.min(mine.first || Infinity, theirs.first || Infinity);
    var out = { last: Math.max(mine.last || 0, theirs.last || 0), items: Math.max(mine.items || 0, theirs.items || 0), minutes: Math.max(mine.minutes || 0, theirs.minutes || 0) };
    if (isFinite(first)) out.first = first;
    return out;
  }

  function mergeInto(incoming) {
    // attempts: the union by stable id (legacy: itemId@time)
    var have = {};
    state.log.forEach(function (a) { have[attemptKey(a)] = true; });
    incoming.log.forEach(function (a) { if (!have[attemptKey(a)]) { have[attemptKey(a)] = true; state.log.push(a); } });
    state.log.sort(function (a, b) { return a.at - b.at; });
    // scheduler state: the most recently reviewed copy
    Object.keys(incoming.items).forEach(function (id) {
      var s = state.items[id], o = incoming.items[id];
      if (!s || (o.last || 0) > (s.last || 0)) state.items[id] = o;
    });
    // keyed records: each by its own timestamp, never by the length of its JSON;
    // a tie keeps this browser's copy. Days and sessions reconcile field by
    // field; the learner's writing keeps its conflicting copy (never dropped).
    ['days', 'artifacts', 'explanations', 'labs', 'portfolio', 'sessions', 'checkpoints'].forEach(function (k) {
      Object.keys(incoming[k] || {}).forEach(function (id) {
        var mine = state[k][id], theirs = incoming[k][id];
        if (!mine) { state[k][id] = theirs; return; }
        if (k === 'days') { state.days[id] = reconcileDay(mine, theirs); return; }
        if (k === 'sessions') { state.sessions[id] = reconcileSession(mine, theirs); return; }
        var a = stampOf(k, theirs), b = stampOf(k, mine), writing = WRITING.indexOf(k) >= 0;
        if (a > b) state[k][id] = writing ? reconcileWriting(theirs, mine) : theirs;
        else if (a === b && writing) state[k][id] = reconcileWriting(mine, theirs);
      });
    });
    Object.keys(incoming.dismissed || {}).forEach(function (id) { state.dismissed[id] = state.dismissed[id] || incoming.dismissed[id]; });
    // tutor notes: the union by time and text, the latest five kept (the cap
    // and the length limit live in tutor.js; the store reads no later module)
    if (incoming.tutor && Array.isArray(incoming.tutor.notes)) {
      var kept = state.tutor && Array.isArray(state.tutor.notes) ? state.tutor.notes : [];
      var held = {};
      kept.forEach(function (n) { held[n.at + '|' + n.text] = true; });
      incoming.tutor.notes.forEach(function (n) {
        var k = n.at + '|' + n.text;
        if (!held[k]) { held[k] = true; kept.push(n); }
      });
      kept.sort(function (a, b) { return a.at - b.at; });
      state.tutor = { notes: kept.slice(-5) };
    }
    // remediation: the union; resolved as soon as either copy is resolved
    var seen = {};
    state.remediation.forEach(function (r) { seen[remediationKey(r)] = true; });
    (incoming.remediation || []).forEach(function (r) {
      var k = remediationKey(r);
      if (!seen[k]) { seen[k] = true; state.remediation.push(r); return; }
      var mine = state.remediation.filter(function (x) { return remediationKey(x) === k; })[0];
      if (mine && r.resolvedAt && !mine.resolvedAt) mine.resolvedAt = r.resolvedAt;
    });
    // the newer diagnostic; this browser's settings and advice stay
    if (stampOf('profile', incoming.profile) > stampOf('profile', state.profile)) state.profile.diagnostic = incoming.profile.diagnostic;
    state.created = Math.min(state.created || Infinity, incoming.created || Infinity);
    if ((incoming.streak && incoming.streak.lastDay || '') > (state.streak.lastDay || '')) state.streak = incoming.streak;
  }

  var snapshot = null; // the state before the last import, until the next one

  function importJSON(text, opts) {
    opts = opts || {};
    var incoming = readIncoming(text); // fully validated, nothing touched yet
    if (opts.dryRun) return previewImport(text, opts);
    // every applied import keeps what it overwrote — a replacement's whole
    // state, a merge's older copies — recoverable until the next import
    snapshot = JSON.stringify(state);
    try { storage.setItem(KEY + '.snapshot', snapshot); } catch (e) { /* memory backend: in memory only */ }
    if (opts.merge) mergeInto(incoming);
    else state = incoming;
    return save();
  }
  // Put back the state an import overwrote (one level: the latest snapshot).
  function undoImport() {
    if (!snapshot) return false;
    var previous = migrate(JSON.parse(snapshot));
    state = previous;
    snapshot = null;
    try { storage.removeItem(KEY + '.snapshot'); } catch (e) { /* ignore */ }
    save();
    return true;
  }
  function hasSnapshot() { return !!snapshot; }

  function reset() {
    var settings = state.settings;
    state = defaults();
    state.settings = settings; // keep the learner's own preferences on reset
    snapshot = null;
    try { storage.removeItem(KEY); storage.removeItem(KEY + '.snapshot'); } catch (e) { /* memory backend */ }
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
    exportJSON: exportJSON, importJSON: importJSON, previewImport: previewImport, undoImport: undoImport,
    hasSnapshot: hasSnapshot,
    validateState: validateState, reset: reset, recordAttempt: recordAttempt,
  };
})(typeof window !== 'undefined' ? window : globalThis);
