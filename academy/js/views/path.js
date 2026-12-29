/* academy/js/views/path.js — the 30-day path: phases, days, honest availability
   (a day is "available" only when both its lesson and bank exist on disk, per the
   generated manifest), status from demonstrated performance, and continuation
   paths. Day 01 … Day 30, never calendar dates. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  V.path = function () {
    R.add('/path', function () { return 'The 30-day path'; }, render, { nav: true });
  };

  function render() {
    var s = A.store.get();
    var path = A.get('path');
    var manifest = A.get('manifest') || { available: [], checkpoints: [] };
    var available = {};
    manifest.available.forEach(function (d) { available[d] = true; });
    var out = U.el('section', { class: 'path' });
    out.appendChild(U.el('h1', { text: 'The 30-day path' }));
    out.appendChild(U.el('p', { class: 'lede', text: 'Thirty bounded days over all 24 chapters and 10 projects, in four phases. A day is complete when its assessment is passed and its artifact is written — never when time has been spent. Days without lesson content yet are marked as landing, not hidden.' }));

    var counts = { complete: 0, available: 0 };
    path.days.forEach(function (d) {
      if (available[d.id]) counts.available++;
      var rec = s.days[d.id];
      if (rec && rec.completedAt) counts.complete++;
    });
    out.appendChild(U.el('div', { class: 'grid' }, [
      U.el('div', { class: 'card stat' }, [U.el('b', { text: String(counts.available) }), U.el('span', { text: 'of 30 days with content' })]),
      U.el('div', { class: 'card stat' }, [U.el('b', { text: String(counts.complete) }), U.el('span', { text: 'days completed' })]),
      U.el('div', { class: 'card stat' }, [U.el('b', { text: s.settings.mode }), U.el('span', { text: 'current mode (change on Start here)' })]),
    ]));

    var phases = path.phases || [];
    phases.forEach(function (ph) {
      out.appendChild(U.el('h2', { class: 'phase', text: 'Phase ' + ph.id + ' — ' + ph.title }));
      ph.days.forEach(function (id) { out.appendChild(dayCard(path, id, available, s)); });
    });
    return out;
  }

  function dayCard(path, id, available, s) {
    var d = path.days.filter(function (x) { return x.id === id; })[0];
    if (!d) return U.el('p');
    var rec = s.days[id] || {};
    var status = !available[id] ? 'landing' : (rec.completedAt ? 'complete' : rec.assessment && rec.assessment.completedAt ? 'assessed' : rec.introducedAt ? 'introduced' : 'open');
    var label = { landing: 'content landing', complete: 'complete', assessed: 'assessed', introduced: 'in progress', open: 'not started' }[status];
    var li = U.el('article', { class: 'card day ' + (d.kind === 'checkpoint' ? 'checkpoint ' : '') + (status === 'landing' ? 'unavailable' : '') });
    li.appendChild(U.el('div', { class: 'daynum', text: String(d.number).padStart(2, '0') }));
    var body = U.el('div', { class: 'day-body' });
    var h = U.el('h3', {});
    if (status === 'landing') h.appendChild(U.el('span', { text: d.title }));
    else h.appendChild(R.link('/lesson/' + id, d.title));
    h.appendChild(U.el('span', { class: 'tag ' + (status === 'complete' ? 'tag-done ' : status === 'assessed' ? 'tag-assessed ' : status === 'landing' ? 'tag-introduced ' : '') + 'tag', text: label }));
    h.appendChild(U.el('span', { class: 'tag', text: d.kind }));
    body.appendChild(h);
    body.appendChild(U.el('p', { text: d.summary }));
    var meta = [d.chapters.length ? 'Chapter' + (d.chapters.length > 1 ? 's' : '') + ' ' + d.chapters.join(', ') : '', d.projects.length ? d.projects.join(', ') : '', 'Artifact: ' + d.artifact, U.fmtMinutes(d.modes[s.settings.mode]) + ' in ' + s.settings.mode + ' mode'].filter(Boolean).join(' · ');
    body.appendChild(U.el('p', { class: 'meta', text: meta }));
    if (status !== 'landing') {
      var row = U.el('div', { class: 'btn-row' });
      row.appendChild(R.link('/lesson/' + id, status === 'open' ? 'Start Day ' + String(d.number).padStart(2, '0') : 'Open Day ' + String(d.number).padStart(2, '0'), 'btn btn-small'));
      body.appendChild(row);
    }
    if (d.continuation && d.continuation.length) {
      var det = U.el('details', { class: 'small' });
      det.appendChild(U.el('summary', { text: 'Continuation paths if you need longer' }));
      det.appendChild(U.el('ul', {}, d.continuation.map(function (c) {
        return U.el('li', {}, U.el('a', { href: U.repoUrl(c.href), target: '_blank', rel: 'noopener' }, c.label));
      })));
      body.appendChild(det);
    }
    li.appendChild(body);
    return li;
  }
})(typeof window !== 'undefined' ? window : globalThis);
