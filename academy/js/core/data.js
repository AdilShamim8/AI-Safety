/* academy/js/core/data.js — the ACADEMY_DEFINE registry and the classic-script
   loader. Classic scripts (not fetch, not ES modules) so the app also runs from
   file:// with no server: see academy/SCHEMA.md §1 and ADR-0005. */
(function (global) {
  'use strict';
  var A = (global.Academy = global.Academy || {});
  var data = (A.data = A.data || {});
  var loaded = {};
  var pending = {};

  // Every data file calls this exactly once, at the top level.
  global.ACADEMY_DEFINE = function (key, obj) {
    if (Object.prototype.hasOwnProperty.call(data, key) && data[key] !== obj) {
      throw new Error('academy: data key ' + key + ' defined twice');
    }
    data[key] = obj;
  };

  // "lesson.day-05" → "data/lessons/day-05.js" (relative to academy/index.html);
  // "labs.x" → "data/labs/x.js" (that family is already plural)
  A.keyToFile = function (key) {
    var dot = key.indexOf('.');
    if (dot === -1) return 'data/' + key + '.js';
    var family = key.slice(0, dot);
    var name = key.slice(dot + 1);
    var dir = family === 'labs' ? 'labs' : family + 's';
    return 'data/' + dir + '/' + name + '.js';
  };

  A.load = function (src) {
    if (loaded[src]) return Promise.resolve(true);
    if (pending[src]) return pending[src];
    pending[src] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false; // keep declaration order deterministic when several load
      s.onload = function () { loaded[src] = true; delete pending[src]; resolve(true); };
      s.onerror = function () {
        delete pending[src];
        reject(new Error('academy: could not load ' + src));
      };
      document.head.appendChild(s);
    });
    return pending[src];
  };

  // Resolve a data key, loading its file on demand. A lesson is fetched only
  // when opened, so the hub never downloads the whole curriculum.
  A.loadKey = function (key) {
    if (Object.prototype.hasOwnProperty.call(data, key)) return Promise.resolve(data[key]);
    return A.load(A.keyToFile(key)).then(function () {
      if (!Object.prototype.hasOwnProperty.call(data, key)) {
        throw new Error('academy: ' + A.keyToFile(key) + ' did not define ' + key);
      }
      return data[key];
    });
  };
  A.loadKeys = function (keys) {
    var out = {};
    return Promise.all(keys.map(function (k) {
      return A.loadKey(k).then(function (v) { out[k] = v; });
    })).then(function () { return out; });
  };
  A.has = function (key) { return Object.prototype.hasOwnProperty.call(data, key); };
  A.get = function (key) { return data[key]; };
})(typeof window !== 'undefined' ? window : globalThis);
