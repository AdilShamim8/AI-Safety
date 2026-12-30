/* academy/js/viz/charts.js — the generic chart kinds every lesson may use.
   SVG only (no <img>, no external libraries), a data table behind every chart
   for accessibility and for readers who want the numbers, and real data only:
   whatever a lesson plots is either a committed artifact, a deterministic
   organism's output, or a toy model the lesson's caption declares.
   Drawn in the browser's own pixels (repair, session 17): every label is
   12 px or more at every width, because a figure is drawn at the width it is
   given and never scaled below one drawing unit to one pixel. A figure that
   cannot fit the space keeps its minimum width and scrolls inside its
   wrapper. Up to 640 px wide the table is the default view; the learner's own
   choice for a chart is kept in the browser until it is cleared. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var V = (A.viz = A.viz || {});
  var kinds = (V.kinds = V.kinds || {});

  V.register = function (id, def) { kinds[id] = def; };
  V.KINDS = function () { return Object.keys(kinds); };

  var FONT = 12;            // the smallest chart text, in CSS px, at every width
  var LEADING = FONT + 2;   // 14 px between lines of text
  var TABLE_DEFAULT_UPTO = 640; // a container this wide, or narrower, opens on its table
  var MIN_WIDTH = { 'chart-flow': 720, 'chart-interval': 560, 'chart-matrix': 520 };
  V.FONT = FONT; V.TABLE_DEFAULT_UPTO = TABLE_DEFAULT_UPTO; V.MIN_WIDTH = MIN_WIDTH;
  var PALETTE = ['#1f4e79', '#c56a1b', '#2e7d4f', '#8e3b8e', '#5a5a5a'];

  // ----- shared helpers -----------------------------------------------------
  function svg(w, h, label) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    // drawing units are CSS px: width and height are explicit, so the figure is
    // never scaled down (the first kit scaled a fixed 640-unit figure into a
    // 330 px column, where an 11-unit label printed at 5.7 px)
    s.setAttribute('width', String(w));
    s.setAttribute('height', String(h));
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

  var SANS = '', ctx = null;
  function sans() {
    if (!SANS) {
      try { SANS = getComputedStyle(document.documentElement).getPropertyValue('--sans') || 'sans-serif'; } catch (e) { SANS = 'sans-serif'; }
    }
    return SANS;
  }
  // The width of a string in the chart's own face, measured by the browser.
  function textWidth(str, bold) {
    try {
      if (!ctx) ctx = document.createElement('canvas').getContext('2d');
      ctx.font = (bold ? '700 ' : '') + FONT + 'px ' + sans();
      return ctx.measureText(String(str)).width;
    } catch (e) { return String(str).length * FONT * 0.56; }
  }
  // Words wrapped into at most `max` lines of `width` px; null when they do not fit.
  function wrap(str, width, max, bold) {
    var words = String(str == null ? '' : str).split(/\s+/).filter(Boolean), lines = [], cur = '';
    if (!words.length) return [''];
    words.forEach(function (w) {
      var next = cur ? cur + ' ' + w : w;
      if (!cur || textWidth(next, bold) <= width) cur = next; // a word alone wider than the line is kept whole
      else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines.length <= max ? lines : null;
  }
  // One line cut with an ellipsis to `width` px.
  function fitLine(str, width, bold) {
    var s = String(str == null ? '' : str);
    if (textWidth(s, bold) <= width) return s;
    while (s.length > 1 && textWidth(s + '…', bold) > width) s = s.slice(0, -1);
    return s.trim() + '…';
  }
  // The label column of a vertical axis: wide enough for the widest tick under
  // the chart's real face. Firefox's default face is wider than Chromium's, and a
  // seven-character percentage ("24.875%") at the old fixed 52 px column ran
  // 1.4 px past the left edge there (S18: Day 14 and Day 26).
  function axisPad(ticks) {
    var w = 0;
    (ticks || []).forEach(function (t) { w = Math.max(w, textWidth(t, false)); });
    return Math.max(52, Math.ceil(w) + 10);
  }
  // At most `max` wrapped lines inside `width` px, else one fitted line. A
  // bold line (a heading) is measured bold: it is wider than the same words set regular.
  function linesFor(str, width, max, bold) {
    var l = wrap(str, width, max, bold);
    return l || [fitLine(str, width, bold)];
  }
  // Writes text lines into the figure; returns how many.
  function writeLines(s, lines, x, y, attrs) {
    lines.forEach(function (l, i) { s.appendChild(node('text', Object.assign({ x: x, y: y + i * LEADING }, attrs || {}), l)); });
    return lines.length;
  }
  // A true unit (at most three characters: "%", "ms") is appended to every
  // tick; anything longer held in `unit` is the quantity's name and is written
  // once above the plot. (The first kit appended whatever `unit` held to each
  // tick, so "selective risk (fraction)" ran into every number and out of the
  // left edge of the figure.)
  function unitParts(data) {
    var u = String(data.unit || '').trim();
    return { tick: u && u.length <= 3 ? u : '', name: u.length > 3 ? u : '' };
  }
  // The quantity's name, the tick unit, and the lines of the title.
  function heading(data, width, opts) {
    var parts = unitParts(data);
    var name = parts.name || data.yLabel || '';
    var lines = name ? linesFor(name, Math.max(width, 60), 2, true) : [];
    return { tick: parts.tick, lines: lines, label: opts.label || name || 'chart' };
  }
  // Category labels: each in at most two lines that fit its slot. When some
  // label cannot, every k-th label is shown on one line (the table has them all).
  function categoryLabels(labels, slot) {
    slot = Math.max(slot, 8);
    var two = labels.map(function (lab) { return wrap(lab, slot, 2); });
    var step = 1;
    if (two.some(function (l) { return !l; })) {
      var widest = Math.max.apply(null, labels.map(function (lab) { return textWidth(lab); }));
      step = Math.max(1, Math.ceil(widest / slot));
      two = labels.map(function (lab) { return [fitLine(lab, slot * step)]; });
    }
    return { lines: two, step: step };
  }
  // Legend entries laid out in rows of `width` px; returns the rows.
  function legendRows(names, width) {
    var rows = [[]], x = 0;
    names.forEach(function (name) {
      var w = 14 + textWidth(name) + 18;
      if (x && x + w > width) { rows.push([]); x = 0; }
      rows[rows.length - 1].push({ name: name, x: x });
      x += w;
    });
    return rows;
  }
  // Legend rows sit at the foot of the figure: the first row where a single
  // row always sat, the others above it, inside the extra height allowed.
  function drawLegend(s, names, colors, x0, bottom, width) {
    var rows = legendRows(names, width);
    var y0 = bottom - 18 - (rows.length - 1) * 16;
    rows.forEach(function (row, r) {
      row.forEach(function (item, j) {
        var x = x0 + item.x;
        s.appendChild(node('rect', { x: x, y: y0 + r * 16, width: 10, height: 10, fill: colors[j % colors.length] }));
        s.appendChild(node('text', { x: x + 14, y: y0 + r * 16 + 9, class: 'viz-axis' }, item.name));
      });
    });
    return rows.length;
  }
  // Positions for x ticks: a tick is kept when it clears the widest label
  // since the last one kept (log and uneven axes included).
  function keepTicks(positions, need) {
    var kept = [], last = null;
    positions.forEach(function (p) {
      if (last === null || p - last >= need) { kept.push(p); last = p; }
    });
    return kept;
  }

  // Every chart renders into a container: a toggle (chart | table) + the figure.
  // The table is built from the same rows the figure draws. The view follows
  // the container's width (the table up to 640 px) unless the learner chose.
  function frame(host, drawSvg, table, opts) {
    opts = opts || {};
    U.clear(host);
    var minWidth = opts.minWidth || MIN_WIDTH[opts.kind] || 480;
    var key = opts.key || (host.isConnected ? location.hash + ':' + Array.prototype.indexOf.call(document.querySelectorAll('.viz-host'), host) : null);
    var wrap = U.el('div', { class: 'viz' });
    var bar = U.el('div', { class: 'viz-bar', role: 'group', 'aria-label': 'View as' });
    var bChart = U.el('button', { type: 'button', class: 'viz-toggle', 'aria-pressed': 'true', text: 'Chart' });
    var bTable = U.el('button', { type: 'button', class: 'viz-toggle', 'aria-pressed': 'false', text: 'Table' });
    bar.appendChild(bChart); bar.appendChild(bTable);
    var bAuto = U.el('button', { type: 'button', class: 'viz-auto', text: 'Back to the automatic view' });
    bAuto.title = 'Table up to 640 px wide, chart above: this clears your choice for this figure';
    bar.appendChild(bAuto);
    var view = U.el('div', { class: 'viz-view' });
    var scroll = U.el('div', { class: 'viz-scroll' });
    wrap.appendChild(bar);
    wrap.appendChild(view);
    host.appendChild(wrap);
    var current = null;
    function chosen() {
      var v = A.store.get().settings.vizViews;
      return key && v && (v[key] === 'chart' || v[key] === 'table') ? v[key] : null;
    }
    function automatic() { return (host.clientWidth || 640) > TABLE_DEFAULT_UPTO ? 'chart' : 'table'; }
    function remember(which) {
      A.store.update(function (s) {
        var v = (s.settings.vizViews = s.settings.vizViews || {});
        if (which && key) v[key] = which; else if (key) delete v[key];
        var ks = Object.keys(v);
        if (ks.length > 300) ks.slice(0, ks.length - 300).forEach(function (k) { delete v[k]; });
      });
      bAuto.hidden = !chosen();
    }
    function draw() {
      U.clear(scroll);
      // two pixels narrower than the host: the figure's border stays inside it
      scroll.appendChild(drawSvg(Math.max((host.clientWidth || 642) - 2, minWidth)));
      // a panel that scrolls is reachable and scrollable from the keyboard
      scroll.tabIndex = scroll.scrollWidth > scroll.clientWidth + 1 ? 0 : -1;
    }
    function show(which) {
      current = which;
      U.clear(view);
      if (which === 'table') {
        // a wide table scrolls inside its wrapper, never the page (360px phones)
        var tw = U.tabwrap('Data table for the figure');
        tw.appendChild(table());
        view.appendChild(tw);
      } else {
        view.appendChild(scroll);
        draw();
      }
      bChart.setAttribute('aria-pressed', which === 'chart' ? 'true' : 'false');
      bTable.setAttribute('aria-pressed', which === 'table' ? 'true' : 'false');
      bAuto.hidden = !chosen();
    }
    bChart.addEventListener('click', function () { remember('chart'); show('chart'); });
    bTable.addEventListener('click', function () { remember('table'); show('table'); });
    bAuto.addEventListener('click', function () { remember(null); show(automatic()); });
    show(chosen() || automatic());
    // A resized screen redraws at the new width (a phone turned, a zoomed
    // browser): an automatic view follows the 640 px rule, a chosen one stays.
    if (typeof ResizeObserver !== 'undefined') {
      var last = host.clientWidth;
      var observer = new ResizeObserver(function () {
        var now = host.clientWidth;
        if (Math.abs(now - last) < 2) return;
        last = now;
        if (current === 'chart') draw(); else if (!chosen()) show(automatic());
      });
      observer.observe(host);
    }
    return wrap;
  }
  V.frame = frame;

  function table(headers, rows, caption) {
    var t = U.el('table', { class: 'viz-table' });
    // a ragged row (more cells than headers) still gives every column a
    // header and a minimum (the validator refuses such a block)
    (rows || []).forEach(function (r) { while (headers.length < r.length) headers.push(''); });
    if (caption) t.appendChild(U.el('caption', { text: caption }));
    var thead = U.el('thead'); var tr = U.el('tr');
    var sum = 0;
    headers.forEach(function (h, j) {
      // a column is never squeezed below what its longest text needs: a number
      // column at 5 rem, a sentence up to 18 rem. Before session 17 a
      // one-line header took its whole width and a 34-character label wrapped
      // into 5–10 lines in a 57 px column. The table's own minimum is the sum
      // (a table's automatic width ignores a cell's min-width once its
      // preferred width exceeds the available one — Day 14's last column fell
      // to 28 px); a table wider than its panel scrolls inside its wrapper.
      var longest = String(h).length;
      rows.forEach(function (r) { var v = r[j]; if (v !== undefined && v !== null) longest = Math.max(longest, String(v).length); });
      var rem = longest <= 12 ? 5 : Math.min(18, 4 + longest * 0.09);
      sum += rem;
      var th = U.el('th', { scope: 'col', text: String(h) });
      th.style.minWidth = rem.toFixed(1) + 'rem';
      tr.appendChild(th);
    });
    t.style.minWidth = 'max(' + sum.toFixed(1) + 'rem, 50%)';
    thead.appendChild(tr); t.appendChild(thead);
    var tb = U.el('tbody');
    rows.forEach(function (r) {
      var rr = U.el('tr');
      r.forEach(function (c, i) { rr.appendChild(i === 0 ? U.el('th', { scope: 'row', text: String(c === undefined || c === null ? '' : c) }) : U.el('td', { text: String(c === undefined || c === null ? '' : c) })); });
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
    var padL = 52, padB = 56, padR = 16;
    var max = 0;
    series.forEach(function (s) { s.values.forEach(function (v) { max = Math.max(max, Math.abs(v)); }); });
    max = max || 1;
    function draw(width) {
      var head = heading(data, width - padL - padR - 4, opts);
      padL = axisPad([0, 1, 2, 3, 4].map(function (g) { return fmtNumber((max * g) / 4) + head.tick; }));
      var padT = 16 + head.lines.length * LEADING;
      var plotW = width - padL - padR, plotH = 320 - padT - padB;
      var n = labels.length, groupW = plotW / Math.max(n, 1);
      var barW = series.length > 1 ? (groupW * 0.8) / series.length : groupW * 0.5;
      var legend = series.length > 1 ? legendRows(series.map(function (s) { return s.name; }), plotW).length : 0;
      var H = 320 + (legend > 1 ? (legend - 1) * 16 : 0);
      var s = svg(width, H, head.label);
      writeLines(s, head.lines, padL, 12, { class: 'viz-head' });
      var zero = padT + plotH; // values are non-negative in this kit's use
      for (var g = 0; g <= 4; g++) {
        var y = padT + plotH - (plotH * g) / 4;
        s.appendChild(node('line', { x1: padL, x2: width - padR, y1: y, y2: y, class: 'viz-grid' }));
        s.appendChild(node('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', class: 'viz-axis' }, fmtNumber((max * g) / 4) + head.tick));
      }
      var cat = categoryLabels(labels, groupW - 4);
      function place(lines, cx, slotStep) {
        // a label near an edge is aligned inward so it never leaves the figure
        var half = Math.max.apply(null, lines.map(function (l) { return textWidth(l); })) / 2;
        if (cx - half < 2) return { x: 2, anchor: 'start' };
        if (cx + half > width - 2) return { x: width - 2, anchor: 'end' };
        return { x: cx, anchor: 'middle' };
      }
      labels.forEach(function (lab, i) {
        series.forEach(function (se, j) {
          var v = se.values[i] || 0;
          var h = (plotH * Math.abs(v)) / max;
          var x = padL + i * groupW + (groupW - barW * series.length) / 2 + j * barW;
          var r = node('rect', { x: x, y: zero - h, width: Math.max(barW - 2, 1), height: h, fill: PALETTE[j % PALETTE.length] });
          r.appendChild(node('title', {}, lab + ' — ' + se.name + ': ' + fmtNumber(v) + (data.unit || '')));
          s.appendChild(r);
        });
        if (i % cat.step === 0) {
          var at = place(cat.lines[i], padL + i * groupW + groupW / 2);
          writeLines(s, cat.lines[i], at.x, zero + 14, { 'text-anchor': at.anchor, class: 'viz-axis' });
        }
      });
      if (series.length > 1) drawLegend(s, series.map(function (se) { return se.name; }), PALETTE, padL, H, plotW);
      return s;
    }
    return frame(host, draw, function () {
      var headers = [data.xLabel || ''].concat(series.map(function (se) { return se.name; }));
      return table(headers, labels.map(function (lab, i) { return [lab].concat(series.map(function (se) { return se.values[i]; })); }), opts.caption);
    }, Object.assign({ kind: 'chart-bar' }, opts));
  }

  // ----- line chart (one or more series over an x axis) ---------------------
  // data: { x: {label, values:[...], log?}, series: [{name, values:[...]}], yLabel?, unit? }
  function line(host, data, opts) {
    opts = opts || {};
    var xs = (data.x || {}).values || [];
    var series = data.series || [];
    var padL = 52, padB = 56, padR = 16;
    var xmin = Math.min.apply(null, xs), xmax = Math.max.apply(null, xs);
    if (data.x && data.x.log) { xmin = Math.log10(xmin); xmax = Math.log10(xmax); }
    var ymin = 0, ymax = 0;
    series.forEach(function (s) { s.values.forEach(function (v) { ymax = Math.max(ymax, v); }); });
    ymax = ymax || 1;
    function draw(width) {
      var head = heading(data, width - padL - padR - 4, opts);
      padL = axisPad([0, 1, 2, 3, 4].map(function (g) { return fmtNumber((ymax * g) / 4) + head.tick; }));
      var padT = 16 + head.lines.length * LEADING;
      var plotW = width - padL - padR, plotH = 320 - padT - padB;
      var legend = series.length > 1 ? legendRows(series.map(function (se) { return se.name; }), plotW).length : 0;
      var H = 320 + (legend > 1 ? (legend - 1) * 16 : 0);
      var px = function (x) { var v = data.x && data.x.log ? Math.log10(x) : x; return padL + (plotW * (v - xmin)) / (xmax - xmin || 1); };
      var py = function (y) { return padT + plotH - (plotH * (y - ymin)) / (ymax - ymin); };
      var s = svg(width, H, head.label);
      writeLines(s, head.lines, padL, 12, { class: 'viz-head' });
      for (var g = 0; g <= 4; g++) {
        var y = padT + plotH - (plotH * g) / 4;
        s.appendChild(node('line', { x1: padL, x2: width - padR, y1: y, y2: y, class: 'viz-grid' }));
        s.appendChild(node('text', { x: padL - 6, y: y + 4, 'text-anchor': 'end', class: 'viz-axis' }, fmtNumber((ymax * g) / 4) + head.tick));
      }
      // x ticks: every one while they clear each other, else a subset
      var tickW = Math.max.apply(null, xs.map(function (x) { return textWidth(fmtNumber(x)); }));
      var tickAt = keepTicks(xs.map(px), tickW + 6);
      xs.forEach(function (x, i) {
        if (tickAt.indexOf(px(x)) < 0) return;
        var lab = fmtNumber(x), half = textWidth(lab) / 2, at = px(x), anchor = 'middle';
        if (at - half < 2) { at = 2; anchor = 'start'; } else if (at + half > width - 2) { at = width - 2; anchor = 'end'; }
        s.appendChild(node('text', { x: at, y: H - padB + 18, 'text-anchor': anchor, class: 'viz-axis' }, lab));
      });
      series.forEach(function (se, j) {
        var d = '';
        se.values.forEach(function (v, i) { d += (i ? 'L' : 'M') + px(xs[i]) + ' ' + py(v); });
        s.appendChild(node('path', { d: d, fill: 'none', stroke: PALETTE[j % PALETTE.length], 'stroke-width': 2 }));
        se.values.forEach(function (v, i) {
          var c = node('circle', { cx: px(xs[i]), cy: py(v), r: 3, fill: PALETTE[j % PALETTE.length] });
          c.appendChild(node('title', {}, se.name + ' at ' + fmtNumber(xs[i]) + ': ' + fmtNumber(v)));
          s.appendChild(c);
        });
      });
      if (series.length > 1) drawLegend(s, series.map(function (se) { return se.name; }), PALETTE, padL, H, plotW);
      return s;
    }
    return frame(host, draw, function () {
      var headers = [data.x.label || 'x'].concat(series.map(function (se) { return se.name; }));
      return table(headers, xs.map(function (x, i) { return [x].concat(series.map(function (se) { return se.values[i]; })); }), opts.caption);
    }, Object.assign({ kind: 'chart-line' }, opts));
  }

  // ----- points with intervals (Wilson intervals etc.) -----------------------
  // data: { points: [{label, value, lo?, hi?}], yLabel?, unit?, loBound: 0, hiBound: 1 }
  function interval(host, data, opts) {
    opts = opts || {};
    var pts = data.points || [];
    var padR = 24;
    var loB = data.loBound === undefined ? 0 : data.loBound, hiB = data.hiBound === undefined ? 1 : data.hiBound;
    function draw(width) {
      // the label column is a third of the figure, 130–230 px; a label wraps
      // inside it on as many lines as a short row can hold
      var padL = Math.max(130, Math.min(230, Math.round(width / 3)));
      var slot = padL - 12;
      var head = heading(data, width - padL - padR - 4, opts);
      var padT = 16 + head.lines.length * LEADING;
      var rows = pts.map(function (p) { var l = linesFor(p.label, slot, 3); return { lines: l, h: Math.max(44, 12 + l.length * LEADING) }; });
      var H = padT + rows.reduce(function (a, r) { return a + r.h; }, 0) + 48;
      var pw = width - padL - padR;
      var px = function (v) { return padL + (pw * (v - loB)) / (hiB - loB); };
      var s = svg(width, H, head.label);
      writeLines(s, head.lines, padL, 12, { class: 'viz-head' });
      [0, 0.25, 0.5, 0.75, 1].forEach(function (g) {
        var x = padL + pw * g;
        s.appendChild(node('line', { x1: x, x2: x, y1: padT, y2: H - 28, class: 'viz-grid' }));
        s.appendChild(node('text', { x: x, y: H - 10, 'text-anchor': 'middle', class: 'viz-axis' }, fmtNumber(loB + (hiB - loB) * g)));
      });
      var top = padT;
      pts.forEach(function (p, i) {
        var row = rows[i], y = top + row.h / 2;
        var ly = y - ((row.lines.length - 1) * LEADING) / 2 + 4;
        writeLines(s, row.lines, padL - 8, ly, { 'text-anchor': 'end', class: 'viz-axis' });
        var g = node('g');
        if (p.lo !== undefined && p.hi !== undefined) {
          g.appendChild(node('line', { x1: px(p.lo), x2: px(p.hi), y1: y, y2: y, stroke: '#1f4e79', 'stroke-width': 8, 'stroke-opacity': 0.25, 'stroke-linecap': 'round' }));
        }
        var c = node('circle', { cx: px(p.value), cy: y, r: 6, fill: '#1f4e79' });
        c.appendChild(node('title', {}, p.label + ': ' + fmtNumber(p.value) + (p.lo !== undefined ? ' [' + fmtNumber(p.lo) + ', ' + fmtNumber(p.hi) + ']' : '')));
        g.appendChild(c);
        s.appendChild(g);
        top += row.h;
      });
      return s;
    }
    return frame(host, draw, function () {
      return table(['point', 'value', 'lower', 'upper'], pts.map(function (p) { return [p.label, p.value, p.lo, p.hi]; }), opts.caption);
    }, Object.assign({ kind: 'chart-interval' }, opts));
  }

  // ----- labelled heatmap / matrix (confusion matrix, risk matrix) -----------
  // data: { rows: {label, values:[{label, ...}]}, cols: {label, values:[...]}, cells: [[number...]], title?, range?: [min,max], cellText?: [[string]] }
  function matrix(host, data, opts) {
    opts = opts || {};
    var rows = data.rows || { label: '', values: [] }, cols = data.cols || { label: '', values: [] };
    var cells = data.cells || [];
    var nR = rows.values.length, nC = cols.values.length;
    var chh = 40, padR = 150;
    var min = data.range ? data.range[0] : 0, max = data.range ? data.range[1] : 1;
    var color = function (v) {
      var t = Math.max(0, Math.min(1, (v - min) / (max - min || 1)));
      // light paper → deep blue, with dark text only on light cells
      var r = Math.round(247 - 200 * t), g = Math.round(244 - 150 * t), b = Math.round(239 - 100 * t);
      return { fill: 'rgb(' + r + ',' + g + ',' + b + ')', dark: t < 0.55 };
    };
    var minWidth = Math.max(MIN_WIDTH['chart-matrix'], 130 + padR + nC * 56);
    function draw(width) {
      var padL = Math.max(110, Math.min(170, Math.round(width / 4)));
      var cw = (width - padL - padR) / Math.max(nC, 1);
      var colLines = cols.values.map(function (c) { return linesFor(c.label || c, cw - 6, 2, true); });
      var padT = 64;
      // tall enough for the rows and for the legend bar (20 steps of 6 px)
      var H = Math.max(padT + nR * chh + 48, padT + 164);
      var s = svg(width, H, opts.label || 'matrix');
      cols.values.forEach(function (c, j) {
        var lines = colLines[j];
        writeLines(s, lines, padL + j * cw + cw / 2, lines.length > 1 ? 12 : 20, { 'text-anchor': 'middle', class: 'viz-axis' });
      });
      s.appendChild(node('text', { x: padL + (width - padL - padR) / 2, y: 44, 'text-anchor': 'middle', class: 'viz-axis viz-head' }, cols.label));
      rows.values.forEach(function (r, i) {
        var y = padT + i * chh;
        var lines = linesFor(r.label || r, padL - 12, 2);
        writeLines(s, lines, padL - 8, y + chh / 2 + 4 - ((lines.length - 1) * LEADING) / 2, { 'text-anchor': 'end', class: 'viz-axis' });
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
      var lx = width - padR + 16;
      s.appendChild(node('text', { x: lx, y: padT + 4, class: 'viz-axis' }, fmtNumber(max)));
      for (var k = 0; k < 20; k++) s.appendChild(node('rect', { x: lx, y: padT + 10 + k * 6, width: 12, height: 6, fill: color(max - (max - min) * k / 19).fill }));
      s.appendChild(node('text', { x: lx, y: padT + 10 + 20 * 6 + 10, class: 'viz-axis' }, fmtNumber(min)));
      s.appendChild(node('text', { x: padL - 8, y: 44, 'text-anchor': 'end', class: 'viz-axis viz-head' }, fitLine(rows.label, padL - 12, true)));
      return s;
    }
    return frame(host, draw, function () {
      var headers = [rows.label].concat(cols.values.map(function (c) { return c.label || c; }));
      return table(headers, rows.values.map(function (r, i) { return [r.label || r].concat(cells[i]); }), opts.caption);
    }, Object.assign({ kind: 'chart-matrix', minWidth: minWidth }, opts));
  }

  // ----- scatter (two numeric columns, optional groups) ----------------------
  // data: { points: [{x, y, group?, label?}], xLabel, yLabel, groups?: [{name, color}] , xRange?, yRange? }
  function scatter(host, data, opts) {
    opts = opts || {};
    var pts = data.points || [];
    var padL = 52, padB = 56, padR = 16;
    var xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
    var xmin = data.xRange ? data.xRange[0] : Math.min.apply(null, xs), xmax = data.xRange ? data.xRange[1] : Math.max.apply(null, xs);
    var ymin = data.yRange ? data.yRange[0] : Math.min.apply(null, ys), ymax = data.yRange ? data.yRange[1] : Math.max.apply(null, ys);
    var gname = {};
    (data.groups || []).forEach(function (g, i) { gname[g.name] = g.color || PALETTE[i % PALETTE.length]; });
    function draw(width) {
      var yTitle = linesFor(data.yLabel || 'y', width - padL - padR - 4, 2, true);
      var padT = 16 + yTitle.length * LEADING;
      var plotW = width - padL - padR, plotH = 360 - padT - padB;
      var legend = (data.groups || []).length ? legendRows(data.groups.map(function (g) { return g.name; }), plotW).length : 0;
      var xTitle = linesFor(data.xLabel || 'x', plotW, 2, true);
      var H = 360 + (legend > 1 ? (legend - 1) * 16 : 0) + (xTitle.length > 1 ? 14 : 0);
      var px = function (x) { return padL + (plotW * (x - xmin)) / (xmax - xmin || 1); };
      var py = function (y) { return padT + plotH - (plotH * (y - ymin)) / (ymax - ymin || 1); };
      var s = svg(width, H, opts.label || 'scatter plot');
      s.appendChild(node('line', { x1: padL, x2: width - padR, y1: padT + plotH, y2: padT + plotH, stroke: '#444' }));
      s.appendChild(node('line', { x1: padL, x2: padL, y1: padT, y2: padT + plotH, stroke: '#444' }));
      writeLines(s, yTitle, padL, 12, { class: 'viz-axis viz-head' });
      writeLines(s, xTitle, width - padR, H - padB + 18, { 'text-anchor': 'end', class: 'viz-axis viz-head' });
      pts.forEach(function (p) {
        var c = node('circle', { cx: px(p.x), cy: py(p.y), r: 4, fill: gname[p.group] || '#1f4e79', 'fill-opacity': 0.85 });
        c.appendChild(node('title', {}, (p.label ? p.label + ': ' : '') + fmtNumber(p.x) + ', ' + fmtNumber(p.y) + (p.group ? ' (' + p.group + ')' : '')));
        s.appendChild(c);
      });
      if (data.groups && data.groups.length) drawLegend(s, data.groups.map(function (g) { return g.name; }), data.groups.map(function (g) { return gname[g.name]; }), padL, H, plotW);
      return s;
    }
    return frame(host, draw, function () {
      return table([data.xLabel || 'x', data.yLabel || 'y', 'group'], pts.map(function (p) { return [p.x, p.y, p.group || '']; }), opts.caption);
    }, Object.assign({ kind: 'chart-scatter' }, opts));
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
        s.appendChild(node('text', { x: layerW * i + layerW / 2, y: 23, 'text-anchor': 'middle', class: 'viz-axis viz-head' }, fitLine(L.label, layerW - 8, true)));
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
        // the node's label in two lines that fit the box (or an ellipsis)
        var words = String(n.label).split(/\s+/), lines = wrap(n.label, 116, 2) || [fitLine(words.slice(0, Math.ceil(words.length / 2)).join(' '), 116), fitLine(words.slice(Math.ceil(words.length / 2)).join(' '), 116)];
        writeLines(g, lines, p.x, p.y - 3, { 'text-anchor': 'middle', class: 'viz-node-label' });
        s.appendChild(g);
      });
      return s;
    }
    return frame(host, draw, function () {
      return table(['from', 'to', 'label', 'stage'], edges.map(function (e) { return [byId[e.from].label, byId[e.to].label, e.label || '', layers[byId[e.to].layer].label]; }), opts.caption);
    }, Object.assign({ kind: 'chart-flow' }, opts));
  }

  // ----- plain data table with optional sort -------------------------------
  // data: { headers: [...], rows: [[...]], caption? }
  function plainTable(host, data, opts) {
    U.clear(host);
    var wrap = U.el('div', { class: 'viz' });
    var t = table(data.headers, data.rows, opts.caption || data.caption);
    var tw = U.tabwrap(opts.caption || data.caption);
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
