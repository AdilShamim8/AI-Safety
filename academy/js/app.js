/* academy/js/app.js — wires the shell: store, views, and the honest build-state
   list on Start Here (a module advertises itself only once its view exists). */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var U = A.util;
  A.views = A.views || {};

  A.boot = function () {
    A.store.init();
    if (!A.store.isPersistent()) A.storageWarning = true;
    // each view file exports a registration function; call them all before routing
    Object.keys(A.views).forEach(function (name) {
      if (typeof A.views[name] === 'function') A.views[name]();
    });
    A.router.start('main');
    // nav state for review due count
    A.updateNav();
    // A save that stops persisting (quota, storage withdrawn) is said at once
    A.store.onPersistence(function (ok) { A.storageWarning = !ok; A.storageBanner(); });
  };
  // The banner: shown on every page while progress is not being saved, with
  // the way out (export). Removed as soon as saves persist again.
  A.storageBanner = function () {
    var main = U.byid('main'), old = U.byid('storage-banner');
    if (!A.storageWarning || !main) { if (old) old.remove(); return; }
    if (old) return;
    var el = U.el('div', { class: 'storage-banner', id: 'storage-banner', role: 'alert' }, [
      U.el('strong', { text: 'Progress is not being saved in this browser. ' }),
      document.createTextNode('Its storage is unavailable or full, so your work lives in this tab only — export it before you close the page. '),
      U.el('a', { href: '#/import', text: 'Export my progress' }),
    ]);
    main.parentNode.insertBefore(el, main);
  };
  A.updateNav = function () {
    var s = A.store.get();
    var el = U.byid('nav-due');
    if (!el) return;
    var n = 0;
    if (A.scheduler) n = A.scheduler.summary(s.items, Date.now()).due;
    el.textContent = n ? 'Review · ' + n + ' due' : 'Review';
    el.classList.toggle('has-due', n > 0);
    A.storageBanner();
  };

  // Honest build state: a module is "available" iff its route is registered.
  A.moduleState = function (pattern) {
    return A.router.has(pattern);
  };
})(typeof window !== 'undefined' ? window : globalThis);
