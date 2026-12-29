/* academy/js/core/router.js — hash routing (#/lesson/day-05) so every view is a
   link that works on GitHub Pages and from file:// alike, with a per-route
   document title, focus management and an aria-live announcement. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  var R = (A.router = A.router || {});
  var routes = [];
  var main = null;

  // pattern "/lesson/:day" → names of the :params
  R.add = function (pattern, title, render, opts) {
    var names = [];
    var re = new RegExp('^' + pattern.replace(/:[A-Za-z]+/g, function (m) {
      names.push(m.slice(1));
      return '([A-Za-z0-9_-]+)';
    }) + '$');
    routes.push({ re: re, names: names, title: title, render: render, opts: opts || {}, pattern: pattern });
  };
  R.has = function (pattern) {
    return routes.some(function (r) { return r.pattern === pattern; });
  };
  R.list = function () { return routes.map(function (r) { return { pattern: r.pattern, title: r.title, nav: r.opts.nav }; }); };

  R.parse = function (hash) {
    var h = (hash || global.location.hash || '#/start').replace(/^#/, '');
    if (!h || h === '/') h = '/start';
    return '/' + h.replace(/^\//, '');
  };

  // Resolve a path to {route, params} or null.
  R.resolve = function (path) {
    for (var i = 0; i < routes.length; i++) {
      var r = routes[i], m = r.re.exec(path);
      if (m) {
        var params = {};
        r.names.forEach(function (n, k) { params[n] = decodeURIComponent(m[k + 1]); });
        return { route: r, params: params, path: path };
      }
    }
    return null;
  };

  R.go = function (path) { global.location.hash = '#' + path; };

  function render() {
    if (!main) return;
    var path = R.parse();
    var hit = R.resolve(path);
    U.clear(main);
    var node;
    if (hit) {
      node = hit.route.render(hit.params, path);
      document.title = hit.route.title(hit.params) + ' — AI Safety Academy';
    } else {
      node = U.el('section', { class: 'notice notice-warn', role: 'status' }, [
        U.el('h2', { text: 'No page at ' + path }),
        U.el('p', { text: 'That address is not part of the Academy.' }),
        U.el('a', { href: '#/path', class: 'btn' }, 'Open the 30-day path'),
      ]);
      document.title = 'Not found — AI Safety Academy';
    }
    if (node) main.appendChild(node);
    R.announce(document.title);
    try { main.focus(); } catch (e) { /* ignore */ }
    global.scrollTo(0, 0);
    R.last = path;
    (R.onRoute || []).forEach(function (fn) { fn(path, hit); });
  }

  R.announce = function (text) {
    var live = U.byid('live');
    if (live) live.textContent = text;
  };
  R.onRoute = [];

  R.start = function (mountId) {
    main = U.byid(mountId || 'main');
    global.addEventListener('hashchange', render);
    render();
  };

  // Link helper that renders a hash link with a plain-text label.
  R.link = function (path, text, cls) { return U.el('a', { href: '#' + path, class: cls || 'link' }, text); };
})(typeof window !== 'undefined' ? window : globalThis);
