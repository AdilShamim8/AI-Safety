/* academy/js/viz/charts.js — the generic chart kinds every lesson may use.
   SVG only (no <img>, no external libraries), a data table behind every chart
   for accessibility and for readers who want the numbers, and real data only:
   whatever a lesson plots is either a committed artifact, a deterministic
   organism's output, or a toy model the lesson's caption declares. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var V = (A.viz = A.viz || {});
  var kinds = (V.kinds = V.kinds || {});

  V.register = function (id, def) { kinds[id] = def; };
  V.KINDS = function () { return Object.keys(kinds); };

  // ----- shared helpers -----------------------------------------------------
  function svg(w, h, label) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    s.setAttribute('width', '100%');
    s.setAttribute('role', 'img');
    s.setAttribute('aria-label', label || 'chart');
    s.setAttribute('class', 'viz-svg');
    return s;
  }
  function node(tag, attrs, text) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text !== undefined) e.textContent = text;
    return e;
  }
  V.node = node; V.svg = svg;

  // Every chart renders into a container: a toggle (chart | table) + the figure.
  // The table is built from the same rows the figure draws.
  function frame(host, label, drawSvg, table) {
    U.clear(host);
    var wrap = U.el('div', { class: 'viz' });
    var view = U.el('div', { class: 'viz-view' });
    var bar = U.el('div', { class: 'viz-bar', role: 'group', 'aria-label': 'View as' });
    var bChart = U.el('button', { type: 'button', class: 'viz-toggle', 'aria-pressed': 'true', text: 'Chart' });
    var bTable = U.el('button', { type: 'button', class: 'viz-toggle', 'aria-pressed': 'false', text: 'Table' });
    bar.appendChild(bChart); bar.appendChild(bTable);
    wrap.appendChild(bar);
    wrap.appendChild(view);
    host.appendChild(wrap);
    function show(which) {
      U.clear(view);
      if (which === 'table') {
        // a wide table scrolls inside its wrapper, never the page (360px phones)
        var tw = U.el('div', { class: 'tabwrap' });
        tw.appendChild(table());
        view.appendChild(tw);
        bTable.setAttribute('aria-pressed', 'true'); bChart.setAttribute('aria-pressed', 'false');
      } else {
        view.appendChild(drawSvg());
        bChart.setAttribute('aria-pressed', 'true'); bTable.setAttribute('aria-pressed', 'false');
      }
    }
    bChart.addEventListener('click', function () { show('chart'); });
    bTable.addEventListener('click', function () { show('table'); });
    show('chart');
    return wrap;
  }
  V.frame = frame;

  function table(headers, rows, caption) {
    var t = U.el('table', { class: 'viz-table' });
    if (caption) t.appendChild(U.el('caption', { text: caption }));
    var thead = U.el('thead'); var tr = U.el('tr');
    headers.forEach(function (h) { tr.appendChild(U.el('th', { scope: 'col', text: String(h) })); });
    thead.appendChild(tr); t.appendChild(thead);
    var tb = U.el('tbody');
    rows.forEach(function (r) {
      var rr = U.el('tr');
      r.forEach(function (c, i) { rr.appendChild(i === 0 ? U.el('th', { scope: 'row', text: String(c) }) : U.el('td', { text: String(c) })); });
      tb.appendChild(rr);
    });
    t.appendChild(tb);
    return t;
  }
  V.table = table;

  function fmtNumber(x) {
    if (typeof x !== 'number') return String(x);
    if (Number.isInteger(x)) return String(x);
    return U.round(x, 3).toString();
  }

  // ----- bar / grouped bar --------------------------------------------------
  // data: { labels: [...], series: [{name, values:[...]}], yLabel?, unit? }
  function bars(host, data, opts) {
    opts = opts || {};
    var series = data.series || [];
    var labels = data.labels || [];
    var W = 640, H = 320, padL = 52, padB = 56, padT = 16, padR = 16;
    var max = 0;
    series.forEach(function (s) { s.values.forEach(function (v) { max = Math.max(max, Math.abs(v)); }); });
    max = max || 1;
    var plotH = H - padT - padB, plotW = W - padL - padR;
    var n = labels.length, groupW = plotW / Math.max(n, 1);
    var barW = series.length > 1 ? (groupW * 0.8) / series.length : groupW * 0.5;
    var palette = ['#1f4e79', '#c56a1b', '#2e7d4f', '#8e3b8e', '#5a5a5a'];
    function draw() {
      var s = svg(W, H, opts.label || data.yLabel || 'bar chart');
      var zero = padT + plotH; // values are non-negative in this kit's use
      for (var g = 0; g <= 4; g++) {
        var y = padT + plotH - (plotH * g) / 4;
        s.appendChild(node('line', { x1: padL, x2: W - padR, y1: y, y2: y, class: 'viz-grid' }));
        s.appendChild(node('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', class: 'viz-axis' }, fmtNumber((max * g) / 4) + (data.unit || '')));
      }
      labels.forEach(function (lab, i) {
        series.forEach(function (se, j) {
          var v = se.values[i] || 0;
          var h = (plotH * Math.abs(v)) / max;
          var x = padL + i * groupW + (groupW - barW * series.length) / 2 + j * barW;
          var r = node('rect', { x: x, y: zero - h, width: barW - 2, height: h, fill: palette[j % palette.length] });
          r.appendChild(node('title', {}, lab + ' — ' + se.name + ': ' + fmtNumber(v) + (data.unit || '')));
          s.appendChild(r);
        });
        var tx = padL + i * groupW + groupW / 2;
        splitLabel(s, lab, tx, zero + 14);
      });
      if (series.length > 1) {
        series.forEach(function (se, j) {
          var x = padL + j * 150;
          s.appendChild(node('rect', { x: x, y: H - 18, width: 10, height: 10, fill: palette[j % palette.length] }));
          s.appendChild(node('text', { x: x + 14, y: H - 9, class: 'viz-axis' }, se.name));
        });
      }
      return s;
    }
    return frame(host, 'bar chart', draw, function () {
      var headers = [data.xLabel || ''].concat(series.map(function (se) { return se.name; }));
      return table(headers, labels.map(function (lab, i) { return [lab].concat(series.map(function (se) { return se.values[i]; })); }), opts.caption);
    });
  }
  function splitLabel(s, lab, x, y) {
    var parts = String(lab).split(/\s+/);
    if (parts.length > 3 || String(lab).length > 14) {
      var mid = Math.ceil(parts.length / 2);
      s.appendChild(node('text', { x: x, y: y, 'text-anchor': 'middle', class: 'viz-axis' }, parts.slice(0, mid).join(' ')));
      s.appendChild(node('text', { x: x, y: y + 12, 'text-anchor': 'middle', class: 'viz-axis' }, parts.slice(mid).join(' ')));
    } else {
      s.appendChild(node('text', { x: x, y: y, 'text-anchor': 'middle', class: 'viz-axis' }, lab));
    }
  }
  V.splitLabel = splitLabel;

  // ----- line chart (one or more series over an x axis) ---------------------
  // data: { x: {label, values:[...]}, series: [{name, values:[...]}], yLabel?, unit?, xLog? }
  function line(host, data, opts) {
    opts = opts || {};
    var xs = (data.x || {}).values || [];
    var series = data.series || [];
    var W = 640, H = 320, padL = 52, padB = 56, padT = 16, padR = 16;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var xmin = Math.min.apply(null, xs), xmax = Math.max.apply(null, xs);
    if (data.x && data.x.log) { xmin = Math.log10(xmin); xmax = Math.log10(xmax); }
    var ymin = 0, ymax = 0;
    series.forEach(function (s) { s.values.forEach(function (v) { ymax = Math.max(ymax, v); }); });
    ymax = ymax || 1;
    var px = function (x) { var v = data.x && data.x.log ? Math.log10(x) : x; return padL + (plotW * (v - xmin)) / (xmax - xmin || 1); };
    var py = function (y) { return padT + plotH - (plotH * (y - ymin)) / (ymax - ymin); };
    var palette = ['#1f4e79', '#c56a1b', '#2e7d4f', '#8e3b8e'];
    function draw() {
      var s = svg(W, H, opts.label || data.yLabel || 'line chart');
      for (var g = 0; g <= 4; g++) {
        var y = padT + plotH - (plotH * g) / 4;
        s.appendChild(node('line', { x1: padL, x2: W - padR, y1: y, y2: y, class: 'viz-grid' }));
        s.appendChild(node('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', class: 'viz-axis' }, fmtNumber((ymax * g) / 4) + (data.unit || '')));
      }
      xs.forEach(function (x, i) { if (i % Math.ceil(xs.length / 8) === 0 || i === xs.length - 1) s.appendChild(node('text', { x: px(x), y: H - padB + 18, 'text-anchor': 'middle', class: 'viz-axis' }, fmtNumber(x))); });
      series.forEach(function (se, j) {
        var d = '';
        se.values.forEach(function (v, i) { d += (i ? 'L' : 'M') + px(xs[i]) + ' ' + py(v); });
        s.appendChild(node('path', { d: d, fill: 'none', stroke: palette[j % palette.length], 'stroke-width': 2 }));
        se.values.forEach(function (v, i) {
          var c = node('circle', { cx: px(xs[i]), cy: py(v), r: 3, fill: palette[j % palette.length] });
          c.appendChild(node('title', {}, se.name + ' at ' + fmtNumber(xs[i]) + ': ' + fmtNumber(v)));
          s.appendChild(c);
        });
      });
      series.forEach(function (se, j) {
        var x = padL + j * 150;
        s.appendChild(node('rect', { x: x, y: H - 18, width: 10, height: 10, fill: palette[j % palette.length] }));
        s.appendChild(node('text', { x: x + 14, y: H - 9, class: 'viz-axis' }, se.name));
      });
      return s;
    }
    return frame(host, 'line chart', draw, function () {
      var headers = [data.x.label || 'x'].concat(series.map(function (se) { return se.name; }));
      return table(headers, xs.map(function (x, i) { return [x].concat(series.map(function (se) { return se.values[i]; })); }), opts.caption);
    });
  }

  // ----- points with intervals (Wilson intervals etc.) -----------------------
  // data: { points: [{label, value, lo?, hi?}], yLabel?, unit?, loBound: 0, hiBound: 1 }
  function interval(host, data, opts) {
    opts = opts || {};
    var pts = data.points || [];
    var W = 640, H = 60 + pts.length * 44, padL = 170, padR = 24;
    var loB = data.loBound === undefined ? 0 : data.loBound, hiB = data.hiBound === undefined ? 1 : data.hiBound;
    var pw = W - padL - padR;
    var px = function (v) { return padL + (pw * (v - loB)) / (hiB - loB); };
    function draw() {
      var s = svg(W, H, opts.label || 'points with intervals');
      [0, 0.25, 0.5, 0.75, 1].forEach(function (g) {
        var x = padL + pw * g;
        s.appendChild(node('line', { x1: x, x2: x, y1: 12, y2: H - 28, class: 'viz-grid' }));
        s.appendChild(node('text', { x: x, y: H - 10, 'text-anchor': 'middle', class: 'viz-axis' }, fmtNumber(loB + (hiB - loB) * g)));
      });
      pts.forEach(function (p, i) {
        var y = 32 + i * 44;
        s.appendChild(node('text', { x: padL - 8, y: y + 4, 'text-anchor': 'end', class: 'viz-axis' }, p.label));
        var g = node('g');
        if (p.lo !== undefined && p.hi !== undefined) {
          g.appendChild(node('line', { x1: px(p.lo), x2: px(p.hi), y1: y, y2: y, stroke: '#1f4e79', 'stroke-width': 8, 'stroke-opacity': 0.25, 'stroke-linecap': 'round' }));
        }
        var c = node('circle', { cx: px(p.value), cy: y, r: 6, fill: '#1f4e79' });
        c.appendChild(node('title', {}, p.label + ': ' + fmtNumber(p.value) + (p.lo !== undefined ? ' [' + fmtNumber(p.lo) + ', ' + fmtNumber(p.hi) + ']' : '')));
        g.appendChild(c);
        s.appendChild(g);
      });
      return s;
    }
    return frame(host, 'points with intervals', draw, function () {
      return table(['point', 'value', 'lower', 'upper'], pts.map(function (p) { return [p.label, p.value, p.lo, p.hi]; }), opts.caption);
    });
  }

  // ----- labelled heatmap / matrix (confusion matrix, risk matrix) -----------
  // data: { rows: {label, values:[{label, ...}]}, cols: {label, values:[...]}, cells: [[number...]], title?, range?: [min,max], cellText?: [[string]] }
  function matrix(host, data, opts) {
    opts = opts || {};
    var rows = data.rows || { label: '', values: [] }, cols = data.cols || { label: '', values: [] };
    var cells = data.cells || [];
    var W = 640, padL = 120, padT = 64, padR = 150;
    var nR = rows.values.length, nC = cols.values.length;
    var cw = (W - padL - padR) / Math.max(nC, 1), chh = 40;
    var H = padT + nR * chh + 48;
    var min = data.range ? data.range[0] : 0, max = data.range ? data.range[1] : 1;
    var color = function (v) {
      var t = Math.max(0, Math.min(1, (v - min) / (max - min || 1)));
      // light paper → deep blue, with dark text only on light cells
      var r = Math.round(247 - 200 * t), g = Math.round(244 - 150 * t), b = Math.round(239 - 100 * t);
      return { fill: 'rgb(' + r + ',' + g + ',' + b + ')', dark: t < 0.55 };
    };
    function draw() {
      var s = svg(W, H, opts.label || 'matrix');
      cols.values.forEach(function (c, j) {
        var tx = padL + j * cw + cw / 2;
        s.appendChild(node('text', { x: tx, y: 20, 'text-anchor': 'middle', class: 'viz-axis' }, c.label || c));
      });
      s.appendChild(node('text', { x: padL + (W - padL - padR) / 2, y: 44, 'text-anchor': 'middle', class: 'viz-axis viz-head' }, cols.label));
      rows.values.forEach(function (r, i) {
        var y = padT + i * chh;
        s.appendChild(node('text', { x: padL - 8, y: y + chh / 2 + 4, 'text-anchor': 'end', class: 'viz-axis' }, r.label || r));
        cells[i].forEach(function (v, j) {
          var c = color(v);
          var rect = node('rect', { x: padL + j * cw, y: y, width: cw, height: chh, fill: c.fill, stroke: '#ffffff' });
          rect.appendChild(node('title', {}, (r.label || r) + ' / ' + (cols.values[j].label || cols.values[j]) + ': ' + fmtNumber(v)));
          s.appendChild(rect);
          var txt = data.cellText ? data.cellText[i][j] : fmtNumber(v);
          s.appendChild(node('text', { x: padL + j * cw + cw / 2, y: y + chh / 2 + 4, 'text-anchor': 'middle', class: c.dark ? 'viz-cell' : 'viz-cell viz-cell-dark' }, txt));
        });
      });
      // legend: min → max
      var lx = W - padR + 16;
      s.appendChild(node('text', { x: lx, y: padT + 4, class: 'viz-axis' }, fmtNumber(max)));
      for (var k = 0; k < 20; k++) s.appendChild(node('rect', { x: lx, y: padT + 10 + k * 6, width: 12, height: 6, fill: color(max - (max - min) * k / 19).fill }));
      s.appendChild(node('text', { x: lx, y: padT + 10 + 20 * 6 + 10, class: 'viz-axis' }, fmtNumber(min)));
      s.appendChild(node('text', { x: padL - 8, y: 44, 'text-anchor': 'end', class: 'viz-axis viz-head' }, rows.label));
      return s;
    }
    return frame(host, 'matrix', draw, function () {
      var headers = [rows.label].concat(cols.values.map(function (c) { return c.label || c; }));
      return table(headers, rows.values.map(function (r, i) { return [r.label || r].concat(cells[i]); }), opts.caption);
    });
  }

  // ----- scatter (two numeric columns, optional groups) ----------------------
  // data: { points: [{x, y, group?, label?}], xLabel, yLabel, groups?: [{name, color}] , xRange?, yRange? }
  function scatter(host, data, opts) {
    opts = opts || {};
    var pts = data.points || [];
    var W = 640, H = 360, padL = 52, padB = 56, padT = 16, padR = 16;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
    var xmin = data.xRange ? data.xRange[0] : Math.min.apply(null, xs), xmax = data.xRange ? data.xRange[1] : Math.max.apply(null, xs);
    var ymin = data.yRange ? data.yRange[0] : Math.min.apply(null, ys), ymax = data.yRange ? data.yRange[1] : Math.max.apply(null, ys);
    var palette = ['#1f4e79', '#c56a1b', '#2e7d4f', '#8e3b8e'];
    var gname = {};
    (data.groups || []).forEach(function (g, i) { gname[g.name] = g.color || palette[i % palette.length]; });
    function px(x) { return padL + (plotW * (x - xmin)) / (xmax - xmin || 1); }
    function py(y) { return padT + plotH - (plotH * (y - ymin)) / (ymax - ymin || 1); }
    function draw() {
      var s = svg(W, H, opts.label || 'scatter plot');
      s.appendChild(node('line', { x1: padL, x2: W - padR, y1: padT + plotH, y2: padT + plotH, stroke: '#444' }));
      s.appendChild(node('line', { x1: padL, x2: padL, y1: padT, y2: padT + plotH, stroke: '#444' }));
      s.appendChild(node('text', { x: W - padR, y: H - padB + 18, 'text-anchor': 'end', class: 'viz-axis' }, data.xLabel || 'x'));
      s.appendChild(node('text', { x: padL - 6, y: padT + 8, 'text-anchor': 'end', class: 'viz-axis' }, data.yLabel || 'y'));
      pts.forEach(function (p) {
        var c = node('circle', { cx: px(p.x), cy: py(p.y), r: 4, fill: gname[p.group] || '#1f4e79', 'fill-opacity': 0.85 });
        c.appendChild(node('title', {}, (p.label ? p.label + ': ' : '') + fmtNumber(p.x) + ', ' + fmtNumber(p.y) + (p.group ? ' (' + p.group + ')' : '')));
        s.appendChild(c);
      });
      (data.groups || []).forEach(function (g, i) {
        var x = padL + i * 150;
        s.appendChild(node('rect', { x: x, y: H - 18, width: 10, height: 10, fill: gname[g.name] }));
        s.appendChild(node('text', { x: x + 14, y: H - 9, class: 'viz-axis' }, g.name));
      });
      return s;
    }
    return frame(host, 'scatter plot', draw, function () {
      return table([data.xLabel || 'x', data.yLabel || 'y', 'group'], pts.map(function (p) { return [p.x, p.y, p.group || '']; }), opts.caption);
    });
  }

  // ----- layered flow diagram (causal pathways, trust boundaries) -------------
  // data: { layers: [{label}], nodes: [{id, label, layer, note?}], edges: [{from, to, label?}] }
  function flow(host, data, opts) {
    opts = opts || {};
    var layers = data.layers || [], nodes = data.nodes || [], edges = data.edges || [];
    var byLayer = {};
    nodes.forEach(function (n) { byLayer[n.layer] = (byLayer[n.layer] || 0) + 1; });
    var W = 720, layerW = W / Math.max(layers.length, 1), H = 60 + Math.max.apply(null, [1].concat(Object.keys(byLayer).map(function (k) { return byLayer[k]; }))) * 70;
    var pos = {};
    var seen = {};
    nodes.forEach(function (n) {
      seen[n.layer] = (seen[n.layer] || 0) + 1;
      pos[n.id] = { x: layerW * n.layer + layerW / 2, y: 56 + (seen[n.layer] - 0.5) * (70 * 1) + 0 };
    });
    var byId = {}; nodes.forEach(function (n) { byId[n.id] = n; });
    function draw() {
      var s = svg(W, H + 20, opts.label || 'flow diagram');
      layers.forEach(function (L, i) {
        s.appendChild(node('rect', { x: layerW * i + 2, y: 8, width: layerW - 4, height: 22, class: 'viz-band' }));
        s.appendChild(node('text', { x: layerW * i + layerW / 2, y: 23, 'text-anchor': 'middle', class: 'viz-axis viz-head' }, L.label));
      });
      edges.forEach(function (e) {
        var a = pos[e.from], b = pos[e.to]; if (!a || !b) return;
        var line = node('line', { x1: a.x, x2: b.x, y1: a.y, y2: b.y, class: 'viz-edge', 'marker-end': 'url(#viz-arrow)' });
        s.appendChild(line);
        if (e.label) s.appendChild(node('text', { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 - 6, 'text-anchor': 'middle', class: 'viz-edge-label' }, e.label));
      });
      var defs = node('defs');
      var marker = node('marker', { id: 'viz-arrow', viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '8', markerHeight: '8', orient: 'auto-start-reverse' });
      marker.appendChild(node('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#444' }));
      defs.appendChild(marker); s.appendChild(defs);
      nodes.forEach(function (n) {
        var p = pos[n.id];
        var g = node('g', { class: 'viz-node', tabindex: '0' });
        var r = node('rect', { x: p.x - 62, y: p.y - 20, width: 124, height: 40, rx: 6, class: 'viz-node-box' });
        r.appendChild(node('title', {}, n.label + (n.note ? ' — ' + n.note : '')));
        g.appendChild(r);
        var words = String(n.label).split(/\s+/); var mid = Math.ceil(words.length / 2);
        g.appendChild(node('text', { x: p.x, y: p.y - 3, 'text-anchor': 'middle', class: 'viz-node-label' }, words.slice(0, mid).join(' ')));
        g.appendChild(node('text', { x: p.x, y: p.y + 11, 'text-anchor': 'middle', class: 'viz-node-label' }, words.slice(mid).join(' ')));
        s.appendChild(g);
      });
      return s;
    }
    return frame(host, 'flow diagram', draw, function () {
      return table(['from', 'to', 'label', 'stage'], edges.map(function (e) { return [byId[e.from].label, byId[e.to].label, e.label || '', layers[byId[e.to].layer].label]; }), opts.caption);
    });
  }

  // ----- plain data table with optional sort -------------------------------
  // data: { headers: [...], rows: [[...]], caption? }
  function plainTable(host, data, opts) {
    U.clear(host);
    var wrap = U.el('div', { class: 'viz' });
    var t = table(data.headers, data.rows, opts.caption || data.caption);
    var tw = U.el('div', { class: 'tabwrap' });
    tw.appendChild(t);
    wrap.appendChild(tw);
    host.appendChild(wrap);
    return wrap;
  }

  V.register('chart-bar', { title: 'Bar chart', render: bars, required: ['labels', 'series'] });
  V.register('chart-line', { title: 'Line chart', render: line, required: ['x', 'series'] });
  V.register('chart-interval', { title: 'Points with intervals', render: interval, required: ['points'] });
  V.register('chart-matrix', { title: 'Labelled matrix', render: matrix, required: ['rows', 'cols', 'cells'] });
  V.register('chart-scatter', { title: 'Scatter plot', render: scatter, required: ['points', 'xLabel', 'yLabel'] });
  V.register('chart-flow', { title: 'Flow diagram', render: flow, required: ['layers', 'nodes', 'edges'] });
  V.register('chart-table', { title: 'Data table', render: plainTable, required: ['headers', 'rows'] });

  // Render by id into a host element; returns false for an unknown kind.
  V.render = function (id, host, data, opts) {
    var k = kinds[id];
    if (!k) return false;
    k.render(host, data, opts || {});
    return true;
  };
})(typeof window !== 'undefined' ? window : globalThis);
