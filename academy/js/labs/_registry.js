/* academy/js/labs/_registry.js — the lab registry. A lab is data
   (data/labs/<id>.js: title, project, the project's real commands, params,
   and the cases derived from the repository's committed files) plus a pure
   function (js/labs/<id>.js) that re-implements the Python organism. The
   re-implementation is parity-checked against expected values computed by the
   Python package itself (scripts/build_academy_data.py writes them into the
   lab data; academy/tests/labs.test.mjs holds the port to them) — a lab that
   drifts from the package fails the suite. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var L = (A.labs = A.labs || {});
  var defs = {};
  var loading = {};

  L.register = function (id, def) {
    def.id = id;
    defs[id] = def;
    return def;
  };
  L.ids = function () { return Object.keys(defs); };
  L.has = function (id) { return Object.prototype.hasOwnProperty.call(defs, id); };
  L.def = function (id) { return defs[id] || null; };

  // Load a lab's data and its code, once. Resolves {data, def}.
  L.load = function (id) {
    if (loading[id]) return loading[id];
    loading[id] = A.loadKey('labs.' + id).then(function (lab) {
      if (defs[id]) return { data: lab.data, lab: lab, def: defs[id] };
      return A.load('js/labs/' + id + '.js').then(function () {
        if (!defs[id]) throw new Error('academy: js/labs/' + id + '.js did not register ' + id);
        return { data: lab.data, lab: lab, def: defs[id] };
      });
    });
    return loading[id];
  };

  // Run a lab: def.run(params, data, lab) → a plain result object. Never
  // throws to the caller: a lab's own error comes back as {error}.
  L.run = function (id, params) {
    var d = defs[id], lab = A.get('labs.' + id);
    if (!d || !lab) return { error: 'Lab ' + id + ' is not loaded.' };
    try {
      return d.run(params || {}, lab.data || {}, lab);
    } catch (e) {
      return { error: e && e.message ? e.message : String(e) };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
