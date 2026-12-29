// academy/tests/harness.mjs — a headless sandbox for the engine's classic
// scripts. Node's vm gives them the `window` and `localStorage` a browser
// would, with no DOM: everything tested here is pure logic.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const ACADEMY = join(dirname(fileURLToPath(import.meta.url)), '..');

// A localStorage stand-in with the real API's semantics (strings or null).
export function fakeStorage(initial = {}) {
  const m = { ...initial };
  return {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); },
    removeItem: (k) => { delete m[k]; },
    dump: () => m,
  };
}

export function makeContext(storage = fakeStorage()) {
  const sandbox = {
    console, JSON, Math, Date, Promise, Array, Object, String, Number, Boolean,
    RegExp, Error, Map, Set, isNaN, parseFloat, parseInt, setTimeout, clearTimeout,
    localStorage: storage,
  };
  sandbox.window = sandbox;
  return vm.createContext(sandbox);
}

export function loadScript(ctx, rel) {
  const code = readFileSync(join(ACADEMY, rel), 'utf8');
  vm.runInContext(code, ctx, { filename: rel });
  return ctx.Academy;
}

// The core modules in dependency order: util → data → store → (others later).
export function core(storage) {
  const ctx = makeContext(storage);
  for (const f of ['js/core/util.js', 'js/core/data.js', 'js/core/store.js']) loadScript(ctx, f);
  return { A: ctx.Academy, ctx };
}

export function loadAll(ctx, files) {
  for (const f of files) loadScript(ctx, f);
  return ctx.Academy;
}
