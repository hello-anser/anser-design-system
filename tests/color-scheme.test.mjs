import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { parseCss } from './css.mjs';

// BO-868: the browser draws its own controls (a checkbox, a select's list, a
// date box, a scrollbar) for the colour scheme the page declares, so every
// theme declares one, in the stylesheet the app installs.
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));

/** Every value `property` is given on exactly `selector`, outside any media block. */
const valuesOf = (selector, property) =>
  sheet
    .filter((r) => !r.media && r.selectors.includes(selector))
    .flatMap((r) => r.decls.filter(([p]) => p === property).map(([, v]) => v));

test('each theme declares its colour scheme, and an unstamped root follows the operating system', () => {
  assert.deepEqual(valuesOf('[data-theme="dark"]', 'color-scheme'), ['dark']);
  assert.deepEqual(valuesOf('[data-theme="light"]', 'color-scheme'), ['light']);
  assert.deepEqual(valuesOf(':root:not([data-theme])', 'color-scheme'), ['light dark']);
});

test('no other rule sets a colour scheme, so nothing overrides a theme', () => {
  const setters = sheet.filter((r) => r.decls.some(([p]) => p === 'color-scheme')).flatMap((r) => r.selectors);
  assert.deepEqual(setters.sort(), [':root:not([data-theme])', '[data-theme="dark"]', '[data-theme="light"]'].sort());
});
