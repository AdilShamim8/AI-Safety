/* academy/js/views/map.js — the Concept Dependency Map: every concept of
   every lesson as a node, its prerequisites as edges, shaded by the learner's
   own mastery estimate, with the same content as a list for narrow screens. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = A.router;
  var V = (A.views = A.views || {});

  V.map = function () { R.add('/map', function () { return 'Concept Dependency Map'; }, render, { nav: false }); };

  var LEVEL_FILL = { none: '#e6dfd4', recognition: '#d9e4ec', recall: '#b7cde0', application: '#8fb2d1', analysis: '#5f8fbe', transfer: '#2f6aa6', research: '#1f4e79' };

  function render() {
    var node = U.el('section', { class: 'cmap' });
    node.appendChild(U.el('h1', { text: 'Concept Dependency Map' }));
    var holder = U.el('div', {});
    node.appendChild(holder);
    holder.appendChild(U.el('p', { class: 'muted', text: 'Loading every lesson…' }));
    var manifest = A.get('manifest') || { lessons: [] };
    A.loadKeys(manifest.lessons.map(function (d) { return 'lesson.' + d; })).then(function () { U.clear(holder); holder.appendChild(content()); }, function (err) {
      U.clear(holder); holder.appendChild(U.el('p', { class: 'notice notice-warn', text: 'The lessons could not all be loaded (' + err.message + ').' }));
    });
    return node;
  }

  function content() {
    var manifest = A.get('manifest');
    var path = A.get('path');
    var days = manifest.lessons.slice().sort(function (a, b) { return Number(a.slice(4)) - Number(b.slice(4)); });
    var nodes = [], edges = [], byId = {};
    days.forEach(function (d, col) {
      var les = A.get('lesson.' + d);
      (les && les.concepts || []).forEach(function (c, row) {
        var n = { id: c.id, label: c.label, oneLine: c.oneLine || '', day: d, col: col, row: row, prereqs: c.prereqs || [] };
        nodes.push(n); byId[c.id] = n;
      });
    });
    nodes.forEach(function (n) { n.prereqs.forEach(function (p) { if (byId[p]) edges.push({ from: byId[p], to: n, known: true }); else edges.push({ from: null, to: n, id: p, known: false }); }); });
    var summ = A.mastery.summary(A.store.get().log, {
      rungsFor: function (c) { return A.mastery.rungs(A.activity.index(), c); },
    });
    var tops = {}; summ.concepts.forEach(function (c) { tops[c.concept] = c.top; });
    var perDay = {};
    nodes.forEach(function (n) { perDay[n.day] = Math.max(perDay[n.day] || 0, n.row + 1); });
    var maxRows = Math.max(1, Math.max.apply(null, Object.keys(perDay).map(function (k) { return perDay[k]; })));
    var COLW = 150, ROWH = 34, PAD = 14, W = days.length * COLW + PAD * 2, H = maxRows * ROWH + PAD * 2 + 20;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('width', W); svg.setAttribute('height', H);
    svg.setAttribute('class', 'viz-svg'); svg.setAttribute('style', 'min-width:' + Math.min(W, 640) + 'px');
    /* role group, not img: the boxes inside are buttons (axe: nested-interactive) */
    svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', 'Concept dependency map: ' + nodes.length + ' concepts in ' + days.length + ' days, arrows from prerequisite to concept');
    function el(name, attrs, text) { var e = document.createElementNS('http://www.w3.org/2000/svg', name); Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); if (text) e.textContent = text; svg.appendChild(e); return e; }
    days.forEach(function (d, col) { el('text', { x: PAD + col * COLW + 5, y: 12, class: 'viz-axis' }, 'Day ' + String(Number(d.slice(4)))); });
    var pos = function (n) { return { x: PAD + n.col * COLW, y: PAD + 16 + n.row * ROWH }; };
    edges.forEach(function (e) {
      if (!e.known) return;
      var a = pos(e.from), b = pos(e.to);
      var x1 = a.x + COLW - 24, y1 = a.y + 14, x2 = b.x - 2, y2 = b.y + 14;
      var mx = (x1 + x2) / 2;
      el('path', { d: 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2, class: 'viz-edge', fill: 'none' });
    });
    var detail = U.el('div', { class: 'card cmap-detail', 'aria-live': 'polite', text: 'Select a concept box above to see what it rests on, your evidence for it, and the day that teaches it.' });
    function show(n) {
      U.clear(detail);
      detail.appendChild(U.el('h3', { text: n.label }));
      detail.appendChild(U.el('p', { class: 'small muted', text: 'Day ' + String(Number(n.day.slice(4))) + ' · ' + n.id }));
      if (n.oneLine) detail.appendChild(U.el('p', { text: n.oneLine }));
      var pr = U.el('p', {}, [U.el('strong', { text: 'Rests on: ' })]);
      if (!n.prereqs.length) pr.appendChild(document.createTextNode('nothing earlier — a starting point.'));
      n.prereqs.forEach(function (p, i) { if (i) pr.appendChild(document.createTextNode(', ')); pr.appendChild(byId[p] ? U.el('button', { type: 'button', class: 'btn btn-secondary btn-small', text: byId[p].label }) : document.createTextNode(p + ' (a day not landed)')); var b = pr.lastChild; if (byId[p]) b.addEventListener('click', function () { show(byId[p]); }); });
      detail.appendChild(pr);
      var c = summ.concepts.filter(function (x) { return x.concept === n.id; })[0];
      detail.appendChild(U.el('p', {}, [U.el('strong', { text: 'Your evidence: ' }), document.createTextNode(c ? c.attempts + ' attempt(s) · ' + c.topLabel + ' · estimate ' + c.estimate : 'none yet')]));
      if (R.has('/lesson/:day')) detail.appendChild(R.link('/lesson/' + n.day, 'Open Day ' + String(Number(n.day.slice(4))), 'btn btn-secondary btn-small'));
      detail.scrollIntoView({ block: 'nearest' });
    }
    nodes.forEach(function (n) {
      var p = pos(n);
      var shown = n.label.length > 21 ? n.label.slice(0, 20) + '…' : n.label;
      /* the accessible name starts with the visible text (WCAG 2.5.3), then the whole label */
      var g = el('g', { class: 'viz-node', tabindex: 0, role: 'button', 'aria-label': shown + (shown === n.label ? '' : ' — ' + n.label) + ', Day ' + String(Number(n.day.slice(4))) + (n.prereqs.length ? ', rests on ' + n.prereqs.length + ' concept(s)' : '') });
      var box = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); box.setAttribute('x', p.x); box.setAttribute('y', p.y); box.setAttribute('width', COLW - 24); box.setAttribute('height', 28); box.setAttribute('rx', 5); box.setAttribute('class', 'viz-node-box'); box.setAttribute('fill', LEVEL_FILL[tops[n.id] || 'none']);
      var tx = document.createElementNS('http://www.w3.org/2000/svg', 'text'); tx.setAttribute('x', p.x + 6); tx.setAttribute('y', p.y + 18); tx.setAttribute('class', 'viz-node-label' + (tops[n.id] && ['transfer', 'research'].indexOf(tops[n.id]) >= 0 ? ' viz-cell-dark' : '')); tx.textContent = shown;
      svg.appendChild(g);
      g.addEventListener('click', function () { show(n); });
      g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); show(n); } });
    });
    var box = U.el('div', {});
    box.appendChild(U.el('p', { text: 'Each box is a concept, under the day that teaches it; an arrow runs from a prerequisite to the concept that rests on it. Shading is your own mastery estimate (darker = higher established level); select a box for its prerequisites, your evidence and the day that teaches it.' }));
    var legend = U.el('p', { class: 'small muted', text: 'Levels: none · recognition · recall · application · analysis · independent transfer · research (light to dark). Edges to concepts whose day has not landed are listed in the details, not drawn.' });
    box.appendChild(legend);
    var tw = U.tabwrap('Concept dependency map'); tw.appendChild(svg); box.appendChild(tw);
    box.appendChild(detail);
    box.appendChild(U.el('h2', { text: 'As a list' }));
    var list = U.el('ul', { class: 'cmap-list' });
    nodes.forEach(function (n) {
      var li = U.el('li', {}, [U.el('strong', { text: n.label + ' ' }), U.el('span', { class: 'small muted', text: '(Day ' + String(Number(n.day.slice(4))) + ')' })]);
      li.appendChild(U.el('span', { class: 'small', text: ' — rests on ' + (n.prereqs.length ? n.prereqs.map(function (p) { return byId[p] ? byId[p].label : p; }).join(', ') : 'nothing earlier') }));
      list.appendChild(li);
    });
    box.appendChild(list);
    return box;
  }
})(typeof window !== 'undefined' ? window : globalThis);
