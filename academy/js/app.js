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
  };
  A.updateNav = function () {
    var s = A.store.get();
    var el = U.byid('nav-due');
    if (!el) return;
    var n = 0;
    if (A.scheduler) n = A.scheduler.summary(s.items, Date.now()).due;
    el.textContent = n ? 'Review · ' + n + ' due' : 'Review';
    el.classList.toggle('has-due', n > 0);
  };

  // Honest build state: a module is "available" iff its route is registered.
  A.moduleState = function (pattern) {
    return A.router.has(pattern);
  };
})(typeof window !== 'undefined' ? window : globalThis);
