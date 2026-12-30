/* academy/js/views/lesson.js — the Interactive Lesson Player. Loads a day's
   lesson and bank, shows the blocks for the learner's mode, enforces
   retrieve-before-explain, records every attempt through activity.js, gates the
   day on its assessment and artifact, and opens remediation for every failure. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var UI = A.ui;
  var V = (A.views = A.views || {});

  V.lesson = function () {
    R.add('/lesson/:day', function (p) { return (dayTitle(p.day)) || 'Lesson'; }, render, { nav: false });
  };

  function dayTitle(day) {
    var p = A.get('path');
    var d = p && p.days.filter(function (x) { return x.id === day; })[0];
    return d ? 'Day ' + String(d.number).padStart(2, '0') + ' — ' + d.title : null;
  }

  function render(params) {
    var day = params.day;
    var node = U.el('section', { class: 'lesson' });
    var meta = dayTitle(day) ? A.get('path').days.filter(function (x) { return x.id === day; })[0] : null;
    if (!meta) {
      node.appendChild(U.el('div', { class: 'notice notice-warn' }, [U.el('h2', { text: 'No such day' }), R.link('/path', 'Back to the 30-day path')]));
      return node;
    }
    var holder = U.el('div', {});
    node.appendChild(holder);
    // A day without content on disk (per the generated manifest) is said to be
    // landing, without a blind load that would fail in the console.
    var manifest = A.get('manifest') || { available: [] };
    if (!A.has('lesson.' + day) && !A.has('bank.' + day) && manifest.available.indexOf(day) < 0) {
      holder.appendChild(landing(meta));
      return node;
    }
    if (meta.kind === 'checkpoint') {
      holder.appendChild(U.el('p', { class: 'muted', text: 'Loading the checkpoint…' }));
      A.loadKeys(['checkpoint.' + day, 'bank.' + day, 'lesson.' + day]).then(function () {
        // a sitting on a fresh form resolves its items from the covered days' banks
        var cp = A.get('checkpoint.' + day);
        var need = A.checkpoint.form(day) ? (cp && cp.covers || []).map(function (d) { return 'bank.' + d; }).filter(function (k) { return !A.get(k); }) : [];
        return (need.length ? A.loadKeys(need) : Promise.resolve()).then(function () {
          U.clear(holder);
          holder.appendChild(checkpointPanel(day, meta, { heading: true }));
        });
      }, function (err) {
        U.clear(holder);
        holder.appendChild(landing(meta, 'The checkpoint for this day is landing (' + err.message + ').'));
      });
      return node;
    }
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading Day ' + String(meta.number).padStart(2, '0') + '…' }));
    A.loadKeys(['lesson.' + day, 'bank.' + day]).then(function (data) {
      U.clear(holder);
      if (meta.kind === 'checkpoint' && !UI.checkpoint) {
        holder.appendChild(U.el('div', { class: 'notice notice-warn' }, [U.el('h2', { text: meta.title }), U.el('p', { text: 'This is a cumulative checkpoint. The checkpoint module lands in a later unit; its data is present and validated.' })]));
        return;
      }
      if (meta.kind === 'checkpoint' && UI.checkpoint) {
        holder.appendChild(UI.checkpoint(data['lesson.' + day], data['bank.' + day], meta));
        return;
      }
      build(holder, meta, data['lesson.' + day], data['bank.' + day], day);
    }).catch(function (e) {
      U.clear(holder);
      holder.appendChild(landing(meta, String(e && e.message || e)));
    });
    return node;
  }

  /* The cumulative checkpoint (Days 07, 15, 24, 30): one item at a time,
     unassisted, then the competency report — sections, concepts with the day
     that teaches each weak one, what was queued for remediation, and the
     artifact (the report plus the learner's own reflection). */
  function checkpointPanel(day, meta, opts) {
    opts = opts || {};
    var CP = A.checkpoint;
    var node = U.el('section', { class: 'checkpoint' });
    var holder = U.el('div', {});
    node.appendChild(holder);
    function pct(x) { return Math.round(100 * x) + '%'; }
    function draw() {
      U.clear(holder);
      var cp = CP.data(day);
      var status = CP.status(day);
      if (opts.heading) holder.appendChild(U.el('h1', { text: meta.title }));
      if (!cp) { holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The checkpoint for this day has not landed yet.' })); return; }
      if (status === 'new') {
        holder.appendChild(U.el('p', { html: U.paragraphs(cp.intro || ('A cumulative, unassisted test of what you learned in ' + (cp.covers || []).map(function (d) { return d.replace('day-', 'Day '); }).join(', ') + '.')) }));
        var secs = U.el('ul');
        cp.sections.forEach(function (s) { secs.appendChild(U.el('li', {}, [U.el('strong', { text: s.title + '. ' }), document.createTextNode(s.items.length + ' items')])); });
        holder.appendChild(secs);
        holder.appendChild(U.el('p', { class: 'small muted', text: 'Unassisted: no hints, and there is no skip — answer every item. An answer marked "not sure" does not count toward the pass. The pass needs ' + pct(cp.passFraction) + ' of answers clean. Five to fifteen items per section cannot resolve a rate finely — the report carries intervals, not just scores.' }));
        var again = CP.takenBefore(day);
        if (again) holder.appendChild(U.el('p', { class: 'small muted', text: 'You have sat this checkpoint before. This sitting draws a fresh form: another question on each of its skills from the days it covers, none you answered in a checkpoint before.' }));
        var go = U.el('button', { type: 'button', class: 'btn', text: again ? 'Begin the checkpoint (a fresh form)' : 'Begin the checkpoint' });
        go.addEventListener('click', function () {
          // the fresh form draws on the covered days' banks: load them first
          var banks = (cp.covers || []).map(function (d) { return 'bank.' + d; }).filter(function (k) { return !A.get(k); });
          (banks.length ? A.loadKeys(banks) : Promise.resolve()).then(function () { CP.begin(day); draw(); }, function (err) {
            holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The covered days\u2019 banks could not be loaded (' + err.message + '). The checkpoint keeps its first form.' }));
          });
        });
        holder.appendChild(U.el('div', { class: 'btn-row' }, [go]));
        return;
      }
      if (status === 'running') {
        var cur = CP.current(day);
        if (!cur) { CP.finish(day); draw(); return; }
        var p = cur.position;
        holder.appendChild(U.el('div', { class: 'meter', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': p.of, 'aria-valuenow': p.index, 'aria-label': 'Checkpoint progress' }, [U.el('span', { style: 'width:' + Math.round(100 * p.index / p.of) + '%' })]));
        holder.appendChild(U.el('p', { class: 'small muted', text: 'Section ' + (p.sectionIndex + 1) + ' of ' + p.ofSections + ' — ' + cur.section.title + ' · item ' + (p.inSection + 1) + ' of ' + p.ofItems + ' · ' + (p.index + 1) + ' of ' + p.of + ' overall' }));
        holder.appendChild(UI.question(cur.item, { source: 'checkpoint', noHints: true, onAnswer: function (r) {
          CP.answer(day, r);
          setTimeout(draw, 1100);
        } }));
        return;
      }
      // done: the competency report
      var rep = CP.report(day);
      if (!rep) { holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The checkpoint finished without a report; retake it.' })); return; }
      holder.appendChild(U.el('h2', { text: rep.title }));
      var verdict = U.el('div', { class: 'notice ' + (rep.passed ? 'notice-ok' : 'notice-warn') }, [
        U.el('strong', { text: rep.passed ? 'Passed. ' : 'Not passed. ' }),
        document.createTextNode(rep.clean + ' of ' + rep.of + ' clean (' + pct(rep.clean / rep.of) + ', Wilson 95% interval [' + pct(rep.interval.lo) + ', ' + pct(rep.interval.hi) + ']); ' + pct(rep.passFraction) + ' needed.'),
      ]);
      holder.appendChild(verdict);
      var host = U.el('div', { class: 'viz-host' });
      holder.appendChild(host);
      if (A.viz) A.viz.render('chart-interval', host, { points: rep.sections.map(function (s) { return { label: s.title, value: s.of ? s.clean / s.of : 0, lo: s.interval.lo, hi: s.interval.hi }; }) }, { caption: 'Clean fraction per section with Wilson 95% intervals.' });
      // a weak section is marked in its own cell, as the text report marks it: a
      // fourth, unnamed marker column was squeezed on a phone and broke mid-word
      holder.appendChild(A.labsUI.table(['section', 'clean / of', 'interval'], rep.sections.map(function (s) { return [s.title + (rep.failedSections.indexOf(s.id) >= 0 ? ' — weak' : ''), s.clean + ' / ' + s.of, '[' + pct(s.interval.lo) + ', ' + pct(s.interval.hi) + ']']; }), 'Sections. "weak" = a clean fraction below the pass fraction.'));
      var rows = rep.concepts.map(function (c) {
        var d = c.day;
        var cell = U.el('td');
        if (d && R.has('/lesson/:day')) cell.appendChild(R.link('/lesson/' + d, d.replace('day-', 'Day '), 'link')); else cell.textContent = d || '—';
        return [c.concept, c.clean + ' / ' + c.of, '[' + pct(c.interval.lo) + ', ' + pct(c.interval.hi) + ']', cell];
      });
      var tw = U.tabwrap('Per-concept mastery table');
      var t = U.el('table', { class: 'dtable' });
      t.appendChild(U.el('caption', { text: 'Per concept, weakest first, with the day that teaches it.' }));
      var thead = U.el('tr'); ['concept', 'clean / of', 'interval', 'taught on'].forEach(function (h) { thead.appendChild(U.el('th', { scope: 'col', text: h })); });
      var th = U.el('thead'); th.appendChild(thead); t.appendChild(th);
      var tb = U.el('tbody');
      rows.forEach(function (r) { var tr = U.el('tr'); tr.appendChild(U.el('th', { scope: 'row', text: r[0] })); tr.appendChild(U.el('td', { text: r[1] })); tr.appendChild(U.el('td', { text: r[2] })); tr.appendChild(r[3]); tb.appendChild(tr); });
      t.appendChild(tb); tw.appendChild(t); holder.appendChild(tw);
      if (rep.weak.length) holder.appendChild(U.el('div', { class: 'notice notice-warn' }, [U.el('strong', { text: 'Weak skills: ' }), document.createTextNode(rep.weak.join(', ') + '. A different question on each is queued in your remediation list (Practice Arena) — the failed question itself never comes back as remediation.')]));
      else holder.appendChild(U.el('p', { class: 'small muted', text: 'No weak skill below the pass fraction.' }));
      // the artifact: the generated report + the learner's reflection
      var saved = A.store.get().artifacts[day];
      var ta = U.el('textarea', { rows: 4, 'aria-label': 'Your reflection' });
      ta.value = saved && saved.reflection ? saved.reflection : '';
      holder.appendChild(U.el('p', { class: 'small muted', text: 'The competency report above is written from your answers. To keep it as this day\'s artifact, write your reflection in a sentence or two (what you will revisit and when) and save:' }));
      holder.appendChild(ta);
      var fb = U.el('div', { 'aria-live': 'polite' });
      var save = U.el('button', { type: 'button', class: 'btn', text: 'Save my competency report and reflection' });
      save.addEventListener('click', function () {
        var text = ta.value.trim();
        if (text.length < 20) { fb.textContent = 'Write a sentence or two first.'; return; }
        A.activity.selfAssess(day, 'artifact', { title: rep.title, text: CP.reportText(day, rep) + '\n\nMy reflection:\n' + text, reflection: text, rubric: {}, generated: 'the report was written from the learner\'s answers; the reflection is the learner\'s' });
        if (A.activity.completeDay) A.activity.completeDay(day);
        U.clear(fb);
        fb.appendChild(U.el('div', { class: 'feedback ok', text: 'Saved as this day\'s artifact.' }));
        A.updateNav();
        if (opts.onSaved) opts.onSaved();
      });
      holder.appendChild(U.el('div', { class: 'btn-row' }, [save]));
      holder.appendChild(fb);
      var retake = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Retake the checkpoint' });
      retake.addEventListener('click', function () { if (window.confirm('Retake? The previous report is replaced (answers already recorded stay in your review queue). The next sitting draws a fresh form.')) { CP.reset(day); draw(); } });
      holder.appendChild(U.el('div', { class: 'btn-row' }, [retake]));
      holder.appendChild(R.link('/path', 'Back to the 30-day path', 'link'));
    }
    draw();
    return node;
  }

  function landing(meta, why) {
    var n = U.el('div', { class: 'notice notice-warn' }, [
      U.el('h1', { text: meta.title }),
      U.el('p', { text: 'This day\'s lesson content is landing. Nothing is shown in its place; come back when it is listed as available on the path.' }),
      R.link('/path', 'Back to the 30-day path'),
    ]);
    if (why) n.appendChild(U.el('p', { class: 'small muted', text: why }));
    return n;
  }

  function build(holder, meta, lesson, bank, day) {
    var s = A.store.get();
    A.store.update(function (st) {
      var d = st.days[day] || (st.days[day] = {});
      if (!d.introducedAt) d.introducedAt = Date.now();
    });
    // Time spent on this render of the day is recorded once, when the router
    // disposes the view (navigation, a same-hash re-render, page close), and
    // under the mode that was active while it was spent — not under whichever
    // mode is current at the end. The old listener was registered on every
    // rebuild and removed only on navigation, so minutes were duplicated and
    // attributed to the newest mode.
    var started = Date.now();
    var modeAtMount = A.store.get().settings.mode;
    R.onDispose(function () {
      var mins = Math.round((Date.now() - started) / 60000);
      if (mins > 0) A.store.update(function (st) {
        var d = st.days[day] || (st.days[day] = {});
        d.minutes = d.minutes || {};
        d.minutes[modeAtMount] = (d.minutes[modeAtMount] || 0) + mins;
      });
    });

    // head
    var head = U.el('div', { class: 'lesson-head' });
    head.appendChild(U.el('p', { class: 'small muted' }, ['Phase ' + meta.phase + ' · Day ' + String(meta.number).padStart(2, '0') + ' · ', meta.chapters.length ? 'Chapter' + (meta.chapters.length > 1 ? 's ' : ' ') + meta.chapters.join(', ') + ' · ' : '', meta.projects.length ? meta.projects.join(', ') + ' · ' : '', meta.kind].join('')));
    head.appendChild(U.el('h1', { text: meta.title }));
    head.appendChild(U.el('p', { class: 'lede', text: lesson.summary || meta.summary }));
    var objectiveList = U.el('ul', { class: 'small' }, (lesson.objectives || []).map(function (o) { return U.el('li', { text: o }); }));
    var obj = U.el('details', { class: 'reveal' }, [U.el('summary', { text: 'By the end of this day you will be able to:' }), objectiveList]);
    head.appendChild(obj);
    head.appendChild(U.el('p', { class: 'small muted', text: 'Artifact you produce: ' + meta.artifact }));
    holder.appendChild(head);

    // mode bar (sticky)
    var bar = U.el('div', { class: 'progress-top' });
    var seg = U.el('div', { class: 'seg', role: 'group', 'aria-label': 'Mode' });
    [['essential', 'Essential ≈60 min'], ['standard', 'Standard ≈120 min'], ['deep', 'Deep research']].forEach(function (m) {
      var b = U.el('button', { type: 'button', 'aria-pressed': s.settings.mode === m[0] ? 'true' : 'false', text: m[1] });
      b.setAttribute('data-rf', 'mode-' + m[0]);
      b.addEventListener('click', function () { A.store.update(function (st) { st.settings.mode = m[0]; }); R.go('/lesson/' + day, { focus: 'mode-' + m[0] }); });
      seg.appendChild(b);
    });
    bar.appendChild(seg);
    var blocks = (lesson.blocks || []).filter(function (b) { return (b.modes || []).indexOf(s.settings.mode[0]) >= 0; });
    var plan = blocks.reduce(function (acc, b) { return acc + ((b.minutes || {})[s.settings.mode[0]] || 0); }, 0);
    bar.appendChild(U.el('span', { class: 'small muted', text: 'Plan: about ' + U.fmtMinutes(plan) + ' in ' + s.settings.mode + ' mode' }));
    holder.appendChild(bar);

    var seen = s.days[day].blocksSeen || {};
    var nav = U.el('nav', { class: 'small muted', 'aria-label': 'Blocks in this lesson' });
    holder.appendChild(nav);
    var results = { assess: [] };
    var list = U.el('div', { class: 'blocks' });
    blocks.forEach(function (b) {
      var sec = U.el('section', { class: 'block block-' + b.type, id: 'block-' + b.id });
      sec.setAttribute('tabindex', '-1'); // a contents link moves focus here
      sec.appendChild(U.el('h2', {}, [U.el('span', { text: blockTitle(b) }), U.el('span', { class: 'tag', text: b.type }), (b.minutes || {})[s.settings.mode[0]] ? U.el('span', { class: 'tag', text: b.minutes[s.settings.mode[0]] + ' min' }) : null]));
      renderBlock(sec, b, lesson, bank, meta, results, day);
      list.appendChild(sec);
      // A bare "#block-…" anchor is a route to the hash router ("No page at
      // /block-…"): the contents list scrolls within the lesson instead, and
      // moves focus to the block so keyboard learners are not sent back to the top.
      var a = U.el('button', { type: 'button', class: 'nav-link' }, blockTitle(b));
      a.addEventListener('click', function () {
        var target = document.getElementById('block-' + b.id);
        if (target) { target.scrollIntoView({ block: 'start' }); target.focus({ preventScroll: true }); }
      });
      nav.appendChild(a);
      nav.appendChild(document.createTextNode(' · '));
      A.store.update(function (st) { var d = st.days[day]; d.blocksSeen = d.blocksSeen || {}; d.blocksSeen[b.id] = (d.blocksSeen[b.id] || 0) + 1; });
    });
    holder.appendChild(list);
    nav.appendChild(document.createTextNode('the end'));

    // completion panel
    var panel = U.el('div', { class: 'card completion' });
    refresh();
    holder.appendChild(panel);

    function refresh() {
      U.clear(panel);
      var st = A.store.get();
      var d = st.days[day] || {};
      var assessed = !!(d.assessment && d.assessment.completedAt);
      var passed = !!(d.assessment && d.assessment.passed);
      var hasArtifact = !!st.artifacts[day];
      panel.appendChild(U.el('h2', { text: 'Day ' + String(meta.number).padStart(2, '0') + ' status' }));
      var rows = [
        statusRow('Lesson opened', !!d.introducedAt, 'opening a lesson never completes a day'),
        statusRow('Assessment ' + (assessed ? '(' + Math.round((d.assessment.passFraction || 0) * 100) + '% clean needed)' : ''), passed, assessed ? 'Scored ' + d.assessment.clean + '/' + d.assessment.of + ' clean in ' + d.assessment.mode + ' mode' : 'not taken yet — the assessment block is below'),
        statusRow('Artifact "' + meta.artifact + '"', hasArtifact, hasArtifact ? 'saved (self-assessed)' : 'not written yet — the artifact block is below'),
      ];
      var t = U.el('table', { class: 'dtable' });
      rows.forEach(function (r) { t.appendChild(r); });
      panel.appendChild(t);
      if (passed && hasArtifact) {
        var done = d.completedAt;
        var b = U.el('button', { type: 'button', class: 'btn', text: done ? 'Day ' + String(meta.number).padStart(2, '0') + ' marked complete' : 'Mark Day ' + String(meta.number).padStart(2, '0') + ' complete' });
        if (done) b.setAttribute('disabled', '');
        b.addEventListener('click', function () { A.activity.completeDay(day); A.updateNav(); refresh(); });
        panel.appendChild(U.el('div', { class: 'btn-row' }, [b, R.link('/path', 'Back to the path', 'btn btn-secondary')]));
      } else {
        panel.appendChild(U.el('p', { class: 'small muted', text: 'A day is complete only when its assessment is passed and its artifact is saved. Time spent on the page is recorded for your own pacing and is never used for progress.' }));
        var nxt = meta.number < 30 ? 'day-' + String(meta.number + 1).padStart(2, '0') : null;
        panel.appendChild(U.el('div', { class: 'btn-row' }, [R.link('/path', 'Back to the path', 'btn btn-secondary'), nxt ? R.link('/lesson/' + nxt, 'Next day anyway (not recommended)', 'btn btn-secondary') : null]));
      }
    }

    // the artifact block refreshes the panel; so does the assessment
    holder._refresh = refresh;
    // the blocks were built after the router's own restore pass ran
    R.restoreDrafts(holder);
    R.restoreFocus(holder);
  }

  function statusRow(name, ok, note) {
    var tr = U.el('tr');
    tr.appendChild(U.el('th', { scope: 'row' }, [U.el('span', { class: 'tag ' + (ok ? 'tag-done ' : 'tag-introduced ') + 'tag', text: ok ? 'done' : 'open' }), document.createTextNode(' '), name]));
    tr.appendChild(U.el('td', { text: note }));
    return tr;
  }

  function blockTitle(b) {
    var names = { retrieve: 'Retrieve first', concept: 'Concept', worked: 'Worked example, then faded', viz: 'Visualize', lab: 'Practical lab', diagnostic: 'Prerequisite diagnostic', elaborate: 'Explain it in your own words', practice: 'Practice', assess: 'Assessment', artifact: 'Your artifact', interleave: 'Mixed review', deep: 'Deep research', readings: 'Readings' };
    return b.title || names[b.type] || b.type;
  }

  function renderBlock(sec, b, lesson, bank, meta, results, day) {
    if (b.type === 'retrieve') {
      sec.appendChild(U.el('p', { html: U.paragraphs(b.prompt) }));
      b.items.forEach(function (id) { sec.appendChild(UI.question(A.activity.item(id), { source: 'retrieve', answerOpts: { markIntroduces: day } })); });
      var det = U.el('details', { class: 'reveal' });
      det.appendChild(U.el('summary', { text: 'After you have answered: the explanation' }));
      det.appendChild(U.el('div', { html: U.paragraphs(b.reveal) }));
      sec.appendChild(det);
    } else if (b.type === 'concept') {
      var c = (lesson.concepts || []).filter(function (x) { return x.id === b.concept; })[0] || {};
      sec.appendChild(U.el('p', { class: 'small muted', text: 'Concept: ' + (c.label || b.concept) + (c.oneLine ? ' — ' + c.oneLine : '') }));
      sec.appendChild(U.el('h3', { text: 'First, from memory' }));
      sec.appendChild(UI.elaboration({ q: b.activate, model: b.idea, essentials: ['I recalled something relevant from earlier (my own judgement)', 'I wrote down what I think happens before reading on'] }, 'retrieve-' + b.id, b.concept));
      sec.appendChild(U.el('h3', { text: 'The idea' }));
      sec.appendChild(U.el('div', { html: U.paragraphs(b.idea) }));
      sec.appendChild(U.el('h3', { text: 'A concrete example' }));
      sec.appendChild(U.el('div', { html: U.paragraphs(b.example) }));
      if (b.notation) {
        sec.appendChild(U.el('h3', { text: 'Notation, only because it is needed' }));
        sec.appendChild(U.el('div', { html: U.paragraphs(b.notation) }));
      }
      if (b.viz) {
        var host = U.el('div', { class: 'viz-host' });
        sec.appendChild(host);
        // keyed as well: the figure's section is not yet in the document here
        A.viz.render(b.viz, host, b.data || {}, { caption: b.caption || '', key: 'lesson:' + day + ':' + b.id + ':viz' });
      }
      if (b.implement) {
        sec.appendChild(U.el('h3', { text: 'See it implemented' }));
        sec.appendChild(U.el('pre', { text: b.implement.code }));
        sec.appendChild(U.el('p', { class: 'small', html: U.inline(b.implement.explain) }));
      }
      if (b.apply) {
        sec.appendChild(U.el('h3', { text: 'Now apply it' }));
        sec.appendChild(UI.question(A.activity.item(b.apply), { source: 'lesson' }));
      }
    } else if (b.type === 'worked') {
      (b.stages || []).forEach(function (st) {
        var modes = st.modes || b.modes || ['e', 's', 'd'];
        if (modes.indexOf(A.store.get().settings.mode[0]) < 0) return;
        var box = U.el('div', { class: 'stage stage-' + st.stage });
        box.appendChild(U.el('h3', { text: stageName(st.stage) + ' — ' + (st.title || '') }));
        box.appendChild(U.el('div', { html: U.paragraphs(st.prompt) }));
        if (st.stage === 'full') {
          box.appendChild(U.el('div', { class: 'reveal', html: U.paragraphs(st.solution) }));
        } else {
          var item = A.activity.item(st.item);
          if (st.hint) { item = Object.assign({}, item, { hint: st.hint }); }
          box.appendChild(UI.question(item, { source: 'worked-' + st.stage }));
        }
        sec.appendChild(box);
      });
    } else if (b.type === 'viz') {
      sec.appendChild(U.el('div', { html: U.paragraphs(b.caption) }));
      var vizHost = U.el('div', { class: 'viz-host' });
      sec.appendChild(vizHost);
      // the figure's key: the learner's chart/table choice for it is kept
      var rendered = A.viz.render(b.viz, vizHost, b.data || {}, { caption: b.caption || '', label: b.title, key: 'lesson:' + day + ':' + b.id });
      if (!rendered) sec.appendChild(U.el('p', { class: 'notice notice-warn', text: 'This visualization is not available yet.' }));
      b.questions.forEach(function (id) { sec.appendChild(UI.question(A.activity.item(id), { source: 'viz' })); });
    } else if (b.type === 'lab') {
      sec.appendChild(U.el('div', { html: U.paragraphs(b.intro) }));
      // which of the five data kinds the lab runs on — from the manifest (the
      // declaration in planning/data_kinds.yaml), so a lesson states it without
      // loading the lab; the panel, when it is embedded, does not repeat it
      var lk = ((A.get('manifest') || {}).labMeta || {})[meta.lab];
      if (meta.lab && lk) {
        var kindLine = U.el('p', { class: 'small data-kind' });
        kindLine.appendChild(document.createTextNode('Data in this lab: ' + lk.label + '. No Academy lab reads a real benchmark or shows a real model\'s output; the five data kinds are in '));
        kindLine.appendChild(U.el('a', { href: U.repoUrl('planning/DATA_PROVENANCE.md'), text: 'planning/DATA_PROVENANCE.md' }));
        kindLine.appendChild(document.createTextNode('.'));
        sec.appendChild(kindLine);
      }
      sec.appendChild(U.el('p', { class: 'small muted', text: 'In the repository (the real organism, deterministic, offline):' }));
      var pre = U.el('pre', { class: 'commands' });
      pre.textContent = b.commands.join('\n');
      sec.appendChild(pre);
      sec.appendChild(U.el('ol', { class: 'steps' }, b.steps.map(function (s) { return U.el('li', { html: U.inline(s) }); })));
      if (meta.lab && A.labs && A.labs.has(meta.lab)) sec.appendChild(UI.labPanel(meta.lab, { kindLine: false }));
      if (R.has('/labs/:id') && meta.lab) sec.appendChild(U.el('div', { class: 'btn-row' }, [R.link('/labs/' + meta.lab, 'Open the lab on its own page', 'btn btn-secondary btn-small')]));
      if (b.checkItem) sec.appendChild(UI.question(A.activity.item(b.checkItem), { source: 'lab' }));
    } else if (b.type === 'diagnostic') {
      // Day 01: the prerequisite diagnostic runs inside the lesson; saving the
      // report as the artifact refreshes the day's status panel.
      sec.appendChild(UI.diagnosticPanel({ onSaved: function () { if (holderRef) holderRef._refresh(); } }));
    } else if (b.type === 'elaborate') {
      b.prompts.forEach(function (p, i) { sec.appendChild(UI.elaboration(p, day + ':' + b.id + ':' + i, (lesson.concepts || [])[0] && lesson.concepts[0].id)); });
    } else if (b.type === 'practice') {
      b.items.forEach(function (id) { sec.appendChild(UI.question(A.activity.item(id), { source: 'practice' })); });
    } else if (b.type === 'assess') {
      var settings = b.settings || {};
      var holder2 = U.el('div', {});
      sec.appendChild(holder2);
      runAssessment(holder2, b, lesson, bank, meta, results, day);
    } else if (b.type === 'artifact') {
      sec.appendChild(UI.artifact(b, day, function () { if (holderRef) holderRef._refresh(); }));
    } else if (b.type === 'interleave') {
      sec.appendChild(U.el('p', { class: 'small muted', text: 'Mixed review of two concept families — deciding WHICH idea applies is the skill.' }));
      b.items.forEach(function (id) { sec.appendChild(UI.question(A.activity.item(id), { source: 'interleave' })); });
    } else if (b.type === 'deep') {
      (b.blocks || []).forEach(function (sb) {
        var box = U.el('div', { class: 'stage' });
        box.appendChild(U.el('h3', { text: deepName(sb.type) + (sb.title ? ' — ' + sb.title : '') }));
        if (sb.text) box.appendChild(U.el('div', { html: U.paragraphs(sb.text) }));
        if (sb.prompt) box.appendChild(U.el('div', { html: U.paragraphs(sb.prompt) }));
        if (sb.type === 'paper') box.appendChild(U.el('ul', {}, (sb.notes || []).map(function (n) { return U.el('li', {}, U.el('a', { href: U.repoUrl(n), target: '_blank', rel: 'noopener' }, n.replace(/^.*\//, ''))); })));
        if (sb.type === 'report' && sb.template) box.appendChild(U.el('p', {}, ['Write it into ', U.el('a', { href: U.repoUrl(sb.template), target: '_blank', rel: 'noopener' }, 'the repository\'s ' + sb.template.split('/').pop()), ' template, and paste the result into your artifact.']));
        if (sb.type === 'derivation' || sb.type === 'error-analysis') {
          box.appendChild(UI.elaboration({ q: sb.task || sb.prompt || 'Write your working.', model: 'Your own derivation or analysis is the artifact here — there is no single model answer; compare it with the chapter\'s solutions and with the repo\'s worked examples.', essentials: ['I showed my working step by step', 'I stated what the result does not establish'] }, day + ':' + b.id + ':' + sb.type + ':' + (sb.title || ''), null));
        }
        sec.appendChild(box);
      });
    } else if (b.type === 'readings') {
      sec.appendChild(U.el('ul', {}, (b.items || []).map(function (r) {
        return U.el('li', {}, [U.el('a', { href: U.repoUrl(r.href), target: '_blank', rel: 'noopener' }, r.label), document.createTextNode(' — ' + r.why)]);
      })));
    }
  }

  var holderRef = null;

  function runAssessment(holder, b, lesson, bank, meta, results, day) {
    var settings = b.settings || {};
    var core = b.items.map(function (id) { return A.activity.item(id); });
    var cumulative = [];
    var earlier = earlierDays(meta.number);
    A.loadKeys(earlier.map(function (d) { return 'bank.' + d; })).then(function () {
      if (settings.cumulative !== false && earlier.length) {
        cumulative = A.select.cumulative(A.activity.index(), earlier, { perDay: 1, states: A.store.get().items, exclude: Object.assign({}, A.activity.heldOut(), A.activity.assessmentSeen()), now: Date.now() }).slice(0, settings.minCumulative || 3);
      }
      draw(core.concat(cumulative));
    }).catch(function () { draw(core); });
    var done = false;
    function draw(items) {
      U.clear(holder);
      // every attempt after the first draws a fresh form: another item of the
      // same skill wherever the bank has one, never an item of an earlier
      // form or of the remediation shown with its answer (the day's state
      // says how many attempts there were, so a reload is not a rehearsal)
      var dayState = A.store.get().days[day] || {};
      var attempts = (dayState.assessmentHistory || []).length + (dayState.assessment ? 1 : 0);
      var form = items, replaced = 0;
      if (attempts > 0) {
        var coreForm = items.slice(0, core.length);
        form = A.select.freshForm(A.activity.index(), items, { states: A.store.get().items, exclude: A.activity.assessmentSeen() });
        replaced = form.slice(0, core.length).filter(function (it, i) { return it.id !== coreForm[i].id; }).length;
      }
      items = form;
      // one result per item: the first counts; a second save or a double click never does
      var seenItem = {};
      items = items.filter(function (it) { return !seenItem[it.id] && (seenItem[it.id] = true); });
      var scored = items.filter(function (it) { return it.type !== 'free'; }).length;
      holder.appendChild(U.el('p', { class: 'small muted', text: (attempts ? 'Attempt ' + (attempts + 1) + ', a fresh form: ' + replaced + ' of ' + core.length + ' of the day\u2019s questions are other items of the same skills, none answered in an assessment or remediation before. ' : '') + items.length + ' questions: ' + scored + ' scored (objective)' + (items.length > scored ? ' and ' + (items.length - scored) + ' free-text (required, self-checked, never scored)' : '') + (cumulative.length ? ' — ' + cumulative.length + ' from earlier days, delayed retrieval' : '') + '. Every one needs your answer. Pass at ' + Math.round((settings.passFraction || 0.8) * 100) + '% clean: correct without a hint and without "not sure". After a first attempt every form is fresh.' }));
      var local = [];
      var byId = {};
      var expected = items.map(function (it) { return it.id; });
      items.forEach(function (it) {
        holder.appendChild(UI.question(it, { source: 'assess', onAnswer: function (r) {
          if (!byId[r.entry.itemId]) { byId[r.entry.itemId] = r; local.push(r); }
          check();
        } }));
      });
      // A free answer saved in an earlier page load is already a response: the
      // question component shows it again, locked, and never reports it, so the
      // gate waited for a save that could not come — a reload after the first
      // free save left the day uncompletable (session 18). Kept in the browser,
      // ungraded, like any free answer.
      items.forEach(function (it) {
        if (it.type !== 'free') return;
        var saved = A.store.get().explanations[it.id];
        if (!saved || typeof saved.text !== 'string' || !saved.text || byId[it.id]) return;
        var kept = { entry: { itemId: it.id, self: true, concept: it.concept || null }, outcome: 'self', grade: { selfAssessed: true, correct: null } };
        byId[it.id] = kept;
        local.push(kept);
      });
      var outcome = U.el('div', { 'aria-live': 'polite' });
      holder.appendChild(outcome);
      if (Object.keys(byId).length === expected.length) check(); // every answer was already kept
      function check() {
        if (Object.keys(byId).length < expected.length || done) return; // every required response
        done = true;
        var gate = A.activity.recordAssessment(day, local, settings.passFraction || 0.8, { expected: expected });
        A.updateNav();
        U.clear(outcome);
        outcome.appendChild(U.el('div', { class: 'notice ' + (gate.record.passed ? 'notice-ok' : 'notice-warn') }, [
          U.el('p', {}, [U.el('strong', { text: gate.record.passed ? 'Assessment passed. ' : 'Not yet. ' }), document.createTextNode(gate.record.clean + ' of ' + gate.record.of + ' clean over the scored items (hints and "not sure" do not count)' + (gate.record.selfAssessed ? '; ' + gate.record.selfAssessed + ' free-text answer' + (gate.record.selfAssessed > 1 ? 's' : '') + ' saved and self-checked, never scored' : '') + ' in ' + gate.record.mode + ' mode.')]),
          gate.failedConcepts.length ? U.el('p', { text: 'Concepts to repair: ' + gate.failedConcepts.join(', ') + '. Different questions on the same skills are below — this is the remediation loop.' }) : null,
        ]));
        if (!gate.record.passed) {
          var failed = local.filter(function (r) { return r.outcome === 'wrong'; }).map(function (r) { return A.activity.item(r.entry.itemId); });
          var rem = A.activity.remediationFor(failed);
          if (rem.length) {
            outcome.appendChild(U.el('p', { class: 'small', text: 'Remediation — new questions, same skills:' }));
            rem.forEach(function (it) { outcome.appendChild(UI.question(it, { source: 'remediation' })); });
          }
          outcome.appendChild(U.el('p', { class: 'small muted', text: 'When you are ready, retake: a fresh form of the same skills, never the questions you have just seen answered.' }));
          var retake = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Retake (different questions)' });
          retake.addEventListener('click', function () { done = false; runAssessment(holder, b, lesson, bank, meta, results, day); });
          outcome.appendChild(U.el('div', { class: 'btn-row' }, [retake, R.link('/practice', 'Open the Practice Arena', 'btn btn-secondary')]));
        } else {
          outcome.appendChild(U.el('p', { class: 'small muted', text: 'Next: write the day\'s artifact (the block below). The day is complete once both are done.' }));
        }
        if (holderRef) holderRef._refresh();
      }
    }
  }

  // The four days before this one whose banks actually exist (per the generated
  // manifest) — never a blind load that would fail on a day still landing.
  function earlierDays(n) {
    var manifest = A.get('manifest') || { banks: [] };
    var out = [];
    for (var i = Math.max(1, n - 4); i < n; i++) {
      var id = 'day-' + String(i).padStart(2, '0');
      if (manifest.banks.indexOf(id) >= 0) out.push(id);
    }
    return out;
  }

  function stageName(s) {
    return { full: 'Fully worked', partial: 'Partly completed — you finish it', guided: 'Guided exercise', independent: 'Independent exercise', transfer: 'Transfer problem' }[s] || s;
  }
  function deepName(t) {
    return { derivation: 'Derivation', paper: 'Research-paper analysis', experiment: 'Controlled experiment', 'error-analysis': 'Error analysis', report: 'Scientific report' }[t] || t;
  }

  // keep a reference to the built holder so blocks can refresh the status panel
  var _build = build;
  build = function (holder, meta, lesson, bank, day) {
    holderRef = holder;
    _build(holder, meta, lesson, bank, day);
  };
})(typeof window !== 'undefined' ? window : globalThis);
