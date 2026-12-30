/* academy/js/core/tutor.js — the tutor handout and the notes a learner keeps
   from a tutor. The handout is plain text made on the device: where the
   learner is (the days opened and passed, the rungs established, the reviews
   due, the diagnostic's advice) — never a question, an answer, an item id, or
   anything the learner wrote. The learner copies it; the Academy sends
   nothing to anyone. A tutor's closing note is kept as text (at most five
   notes, each at most 4,000 characters), shown as text, never parsed, and
   included in the next handout. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var TU = (A.tutor = {});

  TU.MAX_NOTES = 5;
  TU.MAX_NOTE_CHARS = 4000;
  TU.ENTRY = 'academy/tutor/'; // repository-relative: the one pasted URL

  // The starter prompt, for the entry page's absolute address (the entry page
  // carries the same sentence; a browser test holds the two together)
  TU.STARTER = function (entryUrl) {
    return 'Read the page at ' + entryUrl + ' and act as my tutor for the AI Safety Academy. ' +
      'Begin by asking which day or topic I want to work on and what I have already tried; do not teach anything until I answer.';
  };

  // The absolute address of the entry page: the Pages site this copy is served
  // from (the page's own <owner>.github.io/<repo>/), else the configured
  // repository's Pages site (a local server, offline, a fork with its own
  // domain). '' when the base is unknown.
  TU.entryUrl = function (pageUrl, repoBase) {
    var m = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\//.exec(String(repoBase || ''));
    if (!m) return '';
    var own = /^https?:\/\/([A-Za-z0-9-]+)\.github\.io\/([^/?#]+)\//i.exec(String(pageUrl || ''));
    if (own) return 'https://' + own[1].toLowerCase() + '.github.io/' + own[2] + '/' + TU.ENTRY;
    return 'https://' + m[1].toLowerCase() + '.github.io/' + m[2] + '/' + TU.ENTRY;
  };

  // every note on the state, oldest first, whatever an older export carried
  TU.notes = function (s) {
    var t = s && s.tutor;
    return t && Array.isArray(t.notes) ? t.notes : [];
  };

  // Keep a note. A note too long is refused, never cut; returns {ok, reason}.
  TU.keepNote = function (s, text, at) {
    text = String(text == null ? '' : text).replace(/\r\n/g, '\n').trim();
    if (!text) return { ok: false, reason: 'empty' };
    if (text.length > TU.MAX_NOTE_CHARS) return { ok: false, reason: 'long' };
    at = at || Date.now();
    var notes = TU.notes(s).filter(function (n) { return !(n.at === at && n.text === text); });
    notes.push({ at: at, text: text });
    s.tutor = { notes: notes.slice(-TU.MAX_NOTES) };
    return { ok: true };
  };

  TU.removeNote = function (s, at) {
    if (s.tutor) s.tutor = { notes: TU.notes(s).filter(function (n) { return n.at !== at; }) };
  };

  function dayLabel(n) { return 'Day ' + String(n).padStart(2, '0'); }

  // The counts and names of the handout, before the text. Everything here is
  // read from the state; nothing is written into it.
  TU.figures = function (s, opts) {
    opts = opts || {};
    var path = (A.get && A.get('path')) || { days: [] };
    var rungsFor = function (c) { return A.mastery.rungs(A.activity.index(), c); };
    var summ = A.mastery.summary(s.log || [], { rungsFor: rungsFor });
    var rungNames = ['recognition', 'recall', 'application', 'analysis', 'transfer'];
    var established = { recognition: 0, recall: 0, application: 0, analysis: 0, transfer: 0 };
    summ.concepts.forEach(function (c) { rungNames.forEach(function (L) { if (c.established[L]) established[L] += 1; }); });
    var opened = [], passed = [], tried = [];
    path.days.forEach(function (d) {
      var day = s.days[d.id];
      if (!day || !day.introducedAt) return;
      opened.push({ id: d.id, number: d.number, title: d.title });
      if (day.assessment && day.assessment.passed) passed.push(dayLabel(d.number));
      else if (day.assessment) tried.push(dayLabel(d.number));
    });
    var latest = opened.length ? opened[opened.length - 1] : null;
    opened.sort(function (a, b) { return a.number - b.number; });
    var checkpoints = (A.get && A.get('manifest') ? A.get('manifest').checkpoints : []) || [];
    var taken = [], ready = [];
    checkpoints.forEach(function (day) {
      var d = s.days[day] || {}, n = parseInt(day.slice(4), 10);
      if (d.checkpoint && d.checkpoint.status === 'done' && s.checkpoints[day]) {
        taken.push(dayLabel(n) + ' (' + s.checkpoints[day].score + ' of ' + s.checkpoints[day].of + ')');
      } else if (A.checkpoint && A.checkpoint.ready().indexOf(day) >= 0) ready.push(dayLabel(n));
    });
    var diag = s.profile && s.profile.diagnostic;
    var prof = diag && diag.status === 'done' ? diag.profile : null;
    var labIds = Object.keys(s.labs || {}), labRuns = 0;
    labIds.forEach(function (k) { labRuns += ((s.labs[k] || {}).runs || []).length; });
    var cap = (s.days['day-29'] || {}).capstoneSelfScore;
    return {
      now: opts.now || Date.now(),
      mode: (s.settings || {}).mode || 'standard',
      of: path.days.length,
      opened: opened,
      openedLabels: opened.map(function (d) { return dayLabel(d.number); }),
      latest: latest,
      passed: passed,
      tried: tried,
      checkpointsTaken: taken,
      checkpointsReady: ready,
      diagnostic: prof,
      diagnosticAt: prof ? prof.completedAt : (diag && diag.startedAt) || null,
      concepts: summ.concepts.length,
      established: established,
      establishedTotal: summ.concepts.filter(function (c) { return rungNames.some(function (L) { return c.established[L]; }); }).length,
      due: A.scheduler.summary(s.items || {}, opts.now || Date.now()).due,
      labs: labIds.length,
      labRuns: labRuns,
      portfolio: Object.keys(s.portfolio || {}).length,
      capstone: cap !== undefined && cap !== null ? 'rubric self-assessed' : 'rubric not yet self-assessed',
      notes: TU.notes(s),
    };
  };

  // The handout as plain text. Same state, same text (a test pins it).
  TU.handout = function (s, opts) {
    var f = TU.figures(s, opts);
    var L = [];
    L.push('AI Safety Academy — where I am (a handout for a tutor)');
    L.push('Made in my browser on ' + U.localDate(f.now) + '. I am copying this myself; the Academy sends nothing to anyone.');
    L.push('');
    L.push('Mode: ' + f.mode + '. Days opened: ' + f.opened.length + ' of ' + f.of +
      (f.opened.length ? ' — ' + f.openedLabels.join(', ') : '') +
      (f.latest ? '; the latest I opened: ' + dayLabel(f.latest.number) + ' — ' + f.latest.title : '') + '.');
    L.push('Assessments passed: ' + f.passed.length + (f.passed.length ? ' — ' + f.passed.join(', ') : '') +
      '. Attempted, not passed: ' + (f.tried.length ? f.tried.join(', ') : 'none') + '.');
    L.push('Checkpoints taken: ' + (f.checkpointsTaken.length ? f.checkpointsTaken.join('; ') : 'none') +
      '. Ready to take: ' + (f.checkpointsReady.length ? f.checkpointsReady.join(', ') : 'none') + '.');
    if (f.diagnostic) {
      var p = f.diagnostic;
      L.push('Prerequisite diagnostic: done on ' + U.localDate(f.diagnosticAt) + ', ' + p.overall.correct + ' of ' + p.overall.of +
        '; refreshers advised: ' + (p.refreshers.length ? p.refreshers.join(', ') : 'none') +
        '; mode advice: ' + (p.modeAdvice || (p.advisedMode ? 'essential mode' : 'standard mode')) + '.');
    } else {
      L.push('Prerequisite diagnostic: ' + (f.diagnosticAt ? 'started, not finished.' : 'not taken.'));
    }
    L.push('Skills attempted: ' + f.concepts + ' concepts; an established level on ' + f.establishedTotal + ' (recognition ' +
      f.established.recognition + ', recall ' + f.established.recall + ', application ' + f.established.application +
      ', analysis ' + f.established.analysis + ', transfer ' + f.established.transfer + ').');
    L.push('Reviews due: ' + f.due + '. Labs run: ' + f.labs + (f.labRuns ? ' (' + f.labRuns + ' runs)' : '') +
      '. Portfolio entries: ' + f.portfolio + '. Capstone: ' + f.capstone + '.');
    if (f.notes.length) {
      var last = f.notes[f.notes.length - 1];
      L.push('Tutor notes kept: ' + f.notes.length + '; the latest, kept on ' + U.localDate(last.at) + ', is below.');
      L.push('');
      L.push('--- Note kept on ' + U.localDate(last.at) + ' ---');
      L.push(last.text);
    } else {
      L.push('Tutor notes kept: none yet.');
    }
    return L.join('\n');
  };
})(typeof window !== 'undefined' ? window : globalThis);
