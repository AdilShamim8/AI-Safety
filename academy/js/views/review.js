/* academy/js/views/review.js — the Spaced Repetition Review Center: what is
   due today, a review session one item at a time, the interval table (yours
   to change — a default, never an "optimum"), and the open remediation list. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var UI = A.ui;
  var V = (A.views = A.views || {});

  V.review = function () { R.add('/review', function () { return 'Review Center'; }, render, { nav: false }); };

  function pct(x) { return Math.round(100 * x) + '%'; }

  function render() {
    var node = U.el('section', { class: 'review' });
    node.appendChild(U.el('h1', { text: 'Spaced Repetition Review Center' }));
    var holder = U.el('div', {});
    node.appendChild(holder);
    var session = null;
    draw();
    return node;

    function draw() {
      U.clear(holder);
      var s = A.store.get();
      var summ = A.scheduler.summary(s.items, Date.now());
      var due = A.review.due(s.items);
      var open = A.review.open();
      var stats = U.el('div', { class: 'grid' });
      [['due now', summ.due], ['scheduled items', summ.total], ['lapsed (brought back)', summ.lapsed], ['open remediations', open.length]].forEach(function (x) {
        stats.appendChild(U.el('div', { class: 'card stat' }, [U.el('b', { text: String(x[1]) }), U.el('span', { text: x[0] })]));
      });
      holder.appendChild(stats);
      if (A.ui && A.ui.checkpointNotice) A.ui.checkpointNotice(holder); // an untaken checkpoint, one click away
      holder.appendChild(U.el('p', { class: 'muted', text: 'A clean answer schedules the item further out along your interval table; a wrong answer, a hint or a "not sure" brings it back to the next day. The intervals are a default you can change — they are not an optimum, and no learner study has evaluated this Academy (see PEDAGOGY.md).' }));
      if (session) { holder.appendChild(sessionPanel()); return; }
      var row = U.el('div', { class: 'btn-row' });
      var go = U.el('button', { type: 'button', class: 'btn', text: due.length ? 'Start reviewing (' + Math.min(due.length, 20) + ' of ' + due.length + ' due)' : 'Nothing due right now' });
      if (!due.length) go.setAttribute('disabled', '');
      go.addEventListener('click', function () {
        A.review.resolve(due.slice(0, 20)).then(function (res) {
          session = { queue: res.items, i: 0, results: [], missing: res.missing.length };
          draw();
        });
      });
      row.appendChild(go);
      if (open.length) {
        var rem = U.el('button', { type: 'button', class: 'btn btn-secondary', text: 'Review the open remediations (' + open.length + ')' });
        rem.addEventListener('click', function () {
          var ids = []; open.forEach(function (r) { ids = ids.concat(r.assigned || []); });
          A.review.resolve(ids.map(function (id) { return { id: id, day: A.review.dayOf(id), state: s.items[id] || null, overdueDays: 0 }; })).then(function (res) {
            session = { queue: res.items, i: 0, results: [], remediation: true, missing: res.missing.length };
            draw();
          });
        });
        row.appendChild(rem);
      }
      holder.appendChild(row);
      holder.appendChild(intervalsPanel());
      if (open.length) {
        holder.appendChild(U.el('h2', { text: 'Open remediation' }));
        var t = U.el('table', { class: 'dtable' });
        var thead = U.el('tr'); ['skill', 'level', 'failed item', 'practice instead', 'queued'].forEach(function (h) { thead.appendChild(U.el('th', { scope: 'col', text: h })); });
        var th = U.el('thead'); th.appendChild(thead); t.appendChild(th);
        var tb = U.el('tbody');
        open.forEach(function (r) {
          var tr = U.el('tr');
          tr.appendChild(U.el('th', { scope: 'row', text: r.concept }));
          tr.appendChild(U.el('td', { text: r.level || '—' }));
          tr.appendChild(U.el('td', { text: r.failedItem }));
          tr.appendChild(U.el('td', { text: (r.assigned || []).join(', ') || 'no other item on this skill yet' }));
          tr.appendChild(U.el('td', { text: r.day || (r.at ? new Date(r.at).toLocaleDateString() : '—') }));
          tb.appendChild(tr);
        });
        t.appendChild(tb);
        var tw = U.el('div', { class: 'tabwrap' }); tw.appendChild(t); holder.appendChild(tw);
        holder.appendChild(U.el('p', { class: 'small muted', text: 'An entry closes when its replacement item is answered clean.' }));
      }
    }

    function sessionPanel() {
      var q = session.queue;
      var box = U.el('div', { class: 'card' });
      if (session.i >= q.length) {
        var sc = A.activity.scoreSet(session.results);
        box.appendChild(U.el('h2', { text: 'Review session finished' }));
        box.appendChild(U.el('p', { text: sc.correct + ' of ' + sc.of + ' correct, ' + sc.clean + ' clean. Each clean answer moved its item one step further along your interval table; each miss brings it back tomorrow.' }));
        if (session.missing) box.appendChild(U.el('p', { class: 'small muted', text: session.missing + ' scheduled item(s) could not be loaded (their bank is not on disk) and were skipped.' }));
        var again = U.el('button', { type: 'button', class: 'btn', text: 'Back to the Review Center' });
        again.addEventListener('click', function () { session = null; A.updateNav(); draw(); });
        box.appendChild(again);
        return box;
      }
      var cur = q[session.i];
      box.appendChild(U.el('p', { class: 'small muted', text: 'Item ' + (session.i + 1) + ' of ' + q.length + (cur.overdueDays ? ' · ' + cur.overdueDays + ' day' + (cur.overdueDays === 1 ? '' : 's') + ' overdue' : '') + ' · ' + cur.item.concept + ' · ' + cur.item.level }));
      if (cur.state && cur.state.seen) box.appendChild(U.el('p', { class: 'small muted', text: 'Last seen ' + Math.round((Date.now() - cur.state.last) / 86400000) + ' day(s) ago; a clean answer now schedules it in ' + A.scheduler.nextReviewInDays(A.scheduler.apply(cur.state, 'correct', false, Date.now()), A.store.get().settings.intervals) + ' day(s).' }));
      box.appendChild(UI.question(cur.item, { source: session.remediation ? 'remediation' : 'review', onAnswer: function (r) {
        session.results.push(r);
        if (r.outcome === 'correct') A.review.resolveRemediation(cur.item.id);
        session.i += 1;
        A.updateNav();
        setTimeout(function () { U.clear(holder); holder.appendChild(stats()); holder.appendChild(sessionPanel()); }, 1200);
      } }));
      var stop = U.el('button', { type: 'button', class: 'btn btn-secondary btn-small', text: 'Stop here' });
      stop.addEventListener('click', function () { session = null; draw(); });
      box.appendChild(stop);
      return box;
    }
    function stats() {
      var summ = A.scheduler.summary(A.store.get().items, Date.now());
      var stats = U.el('div', { class: 'grid' });
      [['due now', summ.due], ['scheduled items', summ.total], ['lapsed (brought back)', summ.lapsed], ['open remediations', A.review.open().length]].forEach(function (x) {
        stats.appendChild(U.el('div', { class: 'card stat' }, [U.el('b', { text: String(x[1]) }), U.el('span', { text: x[0] })]));
      });
      return stats;
    }

    function intervalsPanel() {
      var card = U.el('div', { class: 'card' });
      card.appendChild(U.el('h2', { text: 'Your interval table (days)' }));
      card.appendChild(U.el('p', { class: 'small muted', text: 'Five ascending positive whole numbers (at most 365): the step after each clean review. This is a configurable default, not a claimed optimum.' }));
      var form = U.el('div', { class: 'lab-form' });
      var inputs = A.store.get().settings.intervals.map(function (v) { var i = U.el('input', { type: 'number', min: 1, max: 365, step: 1, 'aria-label': 'interval in days' }); i.value = v; form.appendChild(i); return i; });
      card.appendChild(form);
      var msg = U.el('div', { 'aria-live': 'polite' });
      var save = U.el('button', { type: 'button', class: 'btn btn-secondary btn-small', text: 'Save intervals' });
      save.addEventListener('click', function () {
        var list = inputs.map(function (i) { return Number(i.value); });
        if (A.review.setIntervals(list)) { msg.textContent = 'Saved. Future clean reviews use these steps; items already scheduled keep their due date until their next answer.'; A.updateNav(); }
        else msg.textContent = 'Not saved: the five numbers must be ascending, whole and positive (max 365).';
      });
      card.appendChild(save); card.appendChild(msg);
      return card;
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
