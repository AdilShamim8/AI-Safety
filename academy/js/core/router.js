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

  // Navigating to the page you are already on is a re-render, not a no-op:
  // assigning the same hash fires no hashchange (on the baseline every
  // "return to this page" control did nothing). A view may name the control
  // to focus afterwards (data-rf) and whether unsaved text is carried over.
  R.go = function (path, opts) {
    var target = '#' + path;
    if (global.location.hash === target || R.parse(global.location.hash) === path) {
      render(opts);
      return;
    }
    global.location.hash = target;
  };
  R.rerender = function (opts) { render(opts); };

  // What the current view must release before the next render: timers,
  // listeners, time recorders. Registered per render, run before every
  // render (and on pagehide, so time spent is not lost on close).
  var disposers = [];
  R.onDispose = function (fn) { if (typeof fn === 'function') disposers.push(fn); };
  function release() {
    var list = disposers;
    disposers = [];
    list.forEach(function (fn) { try { fn(); } catch (e) { /* a failing cleanup must not block navigation */ } });
  }

  // Unsaved text: kept across a re-render of the same page (a mode switch
  // rebuilds the lesson), keyed by the field's id, and only restored into an
  // empty enabled field. In memory for this page session only.
  var drafts = {};
  function captureDrafts(root) {
    var fields = root.querySelectorAll('textarea, input[type="text"], input[inputmode="decimal"]');
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      if (f.id && f.value && !f.disabled) drafts[f.id] = f.value;
    }
  }
  function restoreDrafts(root) {
    var fields = root.querySelectorAll('textarea, input[type="text"], input[inputmode="decimal"]');
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      if (f.id && drafts[f.id] && !f.value && !f.disabled) f.value = drafts[f.id];
    }
  }

  // A named control is focused when it exists now; a view that builds its
  // content after an asynchronous load calls R.restoreFocus(root) and the
  // pending key is honoured there (before, focus fell back to the landmark
  // whenever the control was a few milliseconds late).
  var pendingFocus = null;
  function focusAfter(key) {
    var target = key ? main.querySelector('[data-rf="' + key + '"]:not([disabled])') : null;
    pendingFocus = key && !target ? key : null;
    if (!target) target = main;
    try { target.focus(); } catch (e) { /* ignore */ }
  }
  function restoreFocus(root) {
    if (!pendingFocus) return false;
    var target = root.querySelector('[data-rf="' + pendingFocus + '"]:not([disabled])');
    if (!target) return false;
    pendingFocus = null;
    try { target.focus({ preventScroll: true }); target.scrollIntoView({ block: 'nearest' }); } catch (e) { /* ignore */ }
    return true;
  }

  function render(opts) {
    opts = opts || {};
    if (!main) return;
    var keep = opts.drafts !== false;
    if (keep) captureDrafts(main);
    release();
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
    if (keep) restoreDrafts(main);
    R.scrollables(main);
    R.announce(document.title);
    focusAfter(opts.focus);
    if (!opts.keepScroll) global.scrollTo(0, 0);
    R.last = path;
    (R.onRoute || []).forEach(function (fn) { fn(path, hit); });
  }

  /* Code blocks, code stimuli and templates become keyboard-scrollable when they overflow
     (WCAG 2.1.1; axe: scrollable-region-focusable). Set after a render and on resize:
     whether a block scrolls depends on the width. */
  R.scrollables = function (root) {
    if (!root) return;
    var els = root.querySelectorAll('pre, .stimulus, .template');
    for (var i = 0; i < els.length; i++) {
      var e = els[i], scrolls = e.scrollWidth > e.clientWidth + 1;
      if (scrolls && !e.hasAttribute('tabindex')) {
        e.setAttribute('tabindex', '0'); e.setAttribute('role', 'region');
        if (!e.hasAttribute('aria-label')) e.setAttribute('aria-label', 'Scrollable text');
      } else if (!scrolls && e.getAttribute('tabindex') === '0' && e.getAttribute('aria-label') === 'Scrollable text') {
        e.removeAttribute('tabindex'); e.removeAttribute('role'); e.removeAttribute('aria-label');
      }
    }
  };
  R.announce = function (text) {
    var live = U.byid('live');
    if (live) live.textContent = text;
  };
  R.onRoute = [];

  R.start = function (mountId) {
    main = U.byid(mountId || 'main');
    global.addEventListener('hashchange', function () { render(); });
    global.addEventListener('pagehide', release);
    global.addEventListener('resize', function () { R.scrollables(main); });
    // a question's code stimulus appears after the render, when the learner opens it
    if (global.MutationObserver) {
      new global.MutationObserver(function () { R.scrollables(main); }).observe(main, { childList: true, subtree: true });
    }
    render();
  };
  R.drafts = drafts;
  // a view that builds content after the render (data loads) runs this on it
  R.restoreDrafts = restoreDrafts;
  R.restoreFocus = restoreFocus;

  // Link helper that renders a hash link with a plain-text label.
  R.link = function (path, text, cls) { return U.el('a', { href: '#' + path, class: cls || 'link' }, text); };
})(typeof window !== 'undefined' ? window : globalThis);
