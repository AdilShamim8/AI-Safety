/* academy/js/views/practice.js — the Practice Arena: deliberate practice on
   your weakest skills, on a concept you pick, or on the open remediations —
   one item at a time, least recently practised first, every miss assigning a
   different item on the same skill. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var UI = A.ui;
  var V = (A.views = A.views || {});

  V.practice = function () { R.add('/practice', function () { return 'Practice Arena'; }, render, { nav: false }); };

  // An untaken checkpoint whose covered days the learner has all met is one
  // click away from the Practice Arena and the Review Center (before session 17
  // no page led to a checkpoint). Its data loads on demand, so the notice may
  // arrive a moment after the page; a container that has been drawn again
  // since (a later call for the same box) is left alone. (It lives on A.ui,
  // not A.views: the boot loop calls every A.views function as a registration.)
  UI.checkpointNotice = function (box) {
    var manifest = A.get('manifest') || {};
    var missing = (manifest.checkpoints || []).filter(function (d) { return !A.get('checkpoint.' + d); }).map(function (d) { return 'checkpoint.' + d; });
    var token = (box._noticeToken = (box._noticeToken || 0) + 1);
    function draw() {
      if (box._noticeToken !== token) return; // a later call owns the box now
      var ready = A.checkpoint.ready();
      if (!ready.length) return;
      var n = U.el('p', { class: 'notice', 'aria-label': 'A checkpoint is ready to take' });
      n.appendChild(document.createTextNode('A checkpoint is ready and not yet taken: '));
      ready.forEach(function (day, i) {
        if (i) n.appendChild(document.createTextNode(' · '));
        var data = A.get('checkpoint.' + day);
        n.appendChild(R.link('/lesson/' + day, 'Day ' + day.slice(4) + ' — ' + (data ? data.title : 'checkpoint')));
      });
      n.appendChild(document.createTextNode('. Practice never shows a checkpoint\u2019s own items, before or after it is taken.'));
      box.appendChild(n);
    }
    if (missing.length) A.loadKeys(missing).then(draw, draw); else draw();
  };

  function render() {
    var node = U.el('section', { class: 'practice' });
    node.appendChild(U.el('h1', { text: 'Practice Arena' }));
    var holder = U.el('div', {});
    node.appendChild(holder);
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading the item banks…' }));
    var manifest = A.get('manifest') || { banks: [], lessons: [] };
    var keys = manifest.banks.map(function (d) { return 'bank.' + d; }).concat(manifest.lessons.map(function (d) { return 'lesson.' + d; }));
    A.loadKeys(keys).then(function () { U.clear(holder); holder.appendChild(picker()); }, function (err) {
      U.clear(holder); holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The item banks could not all be loaded (' + err.message + ').' }));
    });
    return node;

    function labels() {
      var out = {};
      manifest.lessons.forEach(function (d) { var l = A.get('lesson.' + d); (l && l.concepts || []).forEach(function (c) { out[c.id] = { label: c.label, day: d }; }); });
      return out;
    }

    function picker() {
      var s = A.store.get();
      var lab = labels();
      var box = U.el('div', {});
      var open = A.review.open();
      var weakest = A.review.weakestTargets(s.log, 5);
      box.appendChild(U.el('p', { text: 'Deliberate practice: a short session on one skill family at a time. Pick what to practise.' }));
      UI.checkpointNotice(box);
      var form = U.el('div', { class: 'lab-form' });
      var sel = U.el('select', { 'aria-label': 'What to practise' });
      var optW = U.el('option', { value: 'weakest', text: weakest.length ? 'My weakest skills (' + weakest.map(function (t) { return lab[t.concept] ? lab[t.concept].label : t.concept; }).join(', ') + ')' : 'My weakest skills (nothing answered yet — answer a lesson first)' });
      if (!weakest.length) optW.setAttribute('disabled', '');
      sel.appendChild(optW);
      if (open.length) sel.appendChild(U.el('option', { value: 'remediation', text: 'Open remediations (' + open.length + ')' }));
      var grp = U.el('optgroup', { label: 'One concept' });
      Object.keys(lab).sort().forEach(function (c) { grp.appendChild(U.el('option', { value: c, text: lab[c].label + ' — Day ' + String(lab[c].day.slice(4)) })); });
      sel.appendChild(grp);
      // the five paired-concept families: a mixed set that alternates the two sides
      var famGrp = U.el('optgroup', { label: 'Paired-concept families (mixed sets)' });
      (A.review.FAMILIES || []).forEach(function (f) { famGrp.appendChild(U.el('option', { value: 'family:' + f.id, text: f.label })); });
      sel.appendChild(famGrp);
      form.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'What to practise' }), sel]));
      var num = U.el('select', { 'aria-label': 'Items in the session' });
      [5, 10, 15].forEach(function (n, i) { var o = U.el('option', { value: String(n), text: n + ' items' }); if (i === 1) o.setAttribute('selected', ''); num.appendChild(o); });
      form.appendChild(U.el('label', { class: 'opt' }, [U.el('span', { class: 'lab-param-label', text: 'Session length' }), num]));
      box.appendChild(form);
      var go = U.el('button', { type: 'button', class: 'btn', text: 'Start practising' });
      go.addEventListener('click', function () {
        var n = Number(num.value), queue;
        if (sel.value === 'remediation') {
          var ids = []; open.forEach(function (r) { ids = ids.concat(r.assigned || []); });
          queue = ids.map(function (id) { return { item: A.activity.item(id), state: s.items[id] || null }; }).filter(function (x) { return x.item; });
        } else if (sel.value.indexOf('family:') === 0) {
          var fam = A.review.family(sel.value.slice(7));
          queue = A.review.familyQueue(A.activity.index(), fam, n, s.items).map(function (it) { return { item: it, state: s.items[it.id] || null }; });
        } else {
          var targets = sel.value === 'weakest' ? weakest : [{ concept: sel.value, level: 'recall' }];
          queue = A.review.practice(A.activity.index(), targets, n).map(function (it) { return { item: it, state: s.items[it.id] || null }; });
        }
        U.clear(holder); holder.appendChild(session(queue, sel.value === 'remediation'));
      });
      box.appendChild(U.el('div', { class: 'btn-row' }, [go]));
      box.appendChild(U.el('p', { class: 'small muted', text: 'A wrong answer queues a different question on the same skill in your remediation list; a hint or a "not sure" never counts toward mastery. Levels are estimates from your own answers — see the Mastery Dashboard for the evidence.' }));
      return box;
    }

    function session(queue, remediation) {
      var st = { i: 0, results: [] };
      var box = U.el('div', { class: 'card' });
      function draw() {
        U.clear(box);
        if (st.i >= queue.length) {
          var sc = A.activity.scoreSet(st.results);
          box.appendChild(U.el('h2', { text: 'Session finished' }));
          box.appendChild(U.el('p', { text: queue.length + ' item(s): ' + sc.correct + ' of ' + sc.of + ' correct, ' + sc.clean + ' clean.' }));
          var back = U.el('button', { type: 'button', class: 'btn', text: 'Another session' });
          back.addEventListener('click', function () { U.clear(holder); holder.appendChild(picker()); A.updateNav(); });
          box.appendChild(back);
          return;
        }
        var cur = queue[st.i];
        var streak = cur.state && cur.state.streak || 0;
        box.appendChild(U.el('p', { class: 'small muted', text: 'Item ' + (st.i + 1) + ' of ' + queue.length + ' · ' + cur.item.concept + ' · ' + cur.item.level + (cur.state && cur.state.seen ? ' · streak ' + streak + (cur.state.lapsed ? ' · lapsed' : '') : ' · first contact') }));
        box.appendChild(UI.question(cur.item, { source: remediation ? 'remediation' : 'practice', onAnswer: function (r) {
          st.results.push(r);
          if (r.outcome === 'correct') A.review.resolveRemediation(cur.item.id);
          st.i += 1; A.updateNav();
          setTimeout(draw, 1200);
        } }));
      }
      draw();
      return box;
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
