// BO-879: Icon, the boards' glyphs, and SegmentedControl's `lg` size, the
// SignUpPlan board's monthly or yearly switch.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { Icon, SegmentedControl } from '../dist/index.js';
import { parseCss } from './css.mjs';

const h = createElement;
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));
const rule = (selector) => sheet.filter((r) => !r.media && r.selectors.includes(selector));
const decl = (selector, prop) => rule(selector).flatMap((r) => r.decls).find(([p]) => p === prop)?.[1];

// Each name's path and stroke, as the board that draws it has them. The
// app's own test reads each path out of its board again, so a glyph that
// drifts from its board fails there too.
const GLYPHS = {
  mail: ['M3 6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 6l9 7 9-7', 1.75],
  clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', 1.9],
  message: ['M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM7 10h10M7 14h6', 1.9],
  check: ['M5 12.5l4.5 4.5L19 7.5', 2.4],
  'shield-check': ['M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.500-7-5.500-7-10V6zM9 12l2 2 4-4', 1.9],
  lock: ['M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z', 1.75],
  'arrow-right': ['M5 12h14M13 6l6 6-6 6', 2.2],
  // BO-892: the Receptionist board's "What it can do" tiles (its email tile is `mail`).
  book: ['M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11', 1.75],
  calendar: ['M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 2v4M16 2v4', 1.75],
  'phone-forward': [
    'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2zM15 3h6v6M21 3l-6 6',
    1.75,
  ],
  chat: ['M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 10h8M8 13h5', 1.75],
  person: ['M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1', 1.75],
};
const ICON_NAMES = Object.keys(GLYPHS);

test('every name renders one stroked path in currentColor, hidden from a screen reader', () => {
  for (const name of ICON_NAMES) {
    const markup = renderToStaticMarkup(h(Icon, { name }));
    assert.equal(
      markup,
      `<svg class="anser-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${GLYPHS[name][1]}" stroke-linecap="round" stroke-linejoin="round" focusable="false" data-icon="${name}" aria-hidden="true"><path d="${GLYPHS[name][0]}"></path></svg>`,
      name,
    );
    assert.doesNotMatch(markup, /#[0-9a-f]{3,8}\b/i, `${name} carries a hex colour`);
  }
});

test("the Receptionist tiles draw at 22px, as the board's 40px tile holds them", () => {
  for (const name of ['book', 'calendar', 'phone-forward', 'chat', 'mail', 'person']) {
    const markup = renderToStaticMarkup(h(Icon, { name, size: 22 }));
    assert.match(markup, /^<svg class="anser-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /, name);
    assert.ok(markup.includes(`<path d="${GLYPHS[name][0]}"></path>`), name);
  }
});

test('a label makes it an image a screen reader names; size, tone and weight are props', () => {
  const markup = renderToStaticMarkup(
    h(Icon, { name: 'check', size: 14, tone: 'positive', strokeWidth: 3, label: 'Included', className: 'x' }),
  );
  assert.match(markup, /^<svg class="anser-icon anser-icon--positive x" width="14" height="14" /);
  assert.match(markup, / stroke-width="3" /);
  assert.match(markup, / role="img" aria-label="Included">/);
  assert.doesNotMatch(markup, /aria-hidden/);
});

test('each tone is a semantic token, never a hex', () => {
  assert.equal(decl('.anser-icon--muted', 'color'), 'var(--a-text-secondary)');
  assert.equal(decl('.anser-icon--positive', 'color'), 'var(--a-status-booked-text)');
  assert.equal(decl('.anser-icon--info', 'color'), 'var(--a-text-link)');
});

const INTERVALS = [
  { label: 'Pay monthly', value: 'month' },
  { label: 'Pay yearly, and pay less', value: 'year' },
];

test('SegmentedControl size="lg": the same markup under the lg class, buttons or radios', () => {
  assert.equal(
    renderToStaticMarkup(h(SegmentedControl, { size: 'lg', options: INTERVALS, value: 'month' })),
    '<div role="group" class="anser-segmented anser-segmented--lg"><button type="button" aria-pressed="true" class="anser-segmented__pill anser-segmented__pill--on">Pay monthly</button><button type="button" aria-pressed="false" class="anser-segmented__pill">Pay yearly, and pay less</button></div>',
  );
  assert.match(
    renderToStaticMarkup(h(SegmentedControl, { size: 'lg', name: 'interval', options: INTERVALS, defaultValue: 'year' })),
    /<div class="anser-segmented anser-segmented--lg">/,
  );
});

test('SegmentedControl size="lg" is the SignUpPlan board\'s switch: 44px pills, 22px padding, 15px type, in a track', () => {
  const pill = '.anser-segmented--lg .anser-segmented__pill';
  assert.equal(decl(pill, 'min-height'), '44px');
  assert.equal(decl(pill, 'padding'), '0 22px');
  assert.equal(decl(pill, 'font-size'), 'var(--anser-size-small)');
  assert.equal(decl('.anser-segmented--lg', 'padding'), 'var(--anser-space-1)');
  assert.equal(decl('.anser-segmented--lg', 'box-shadow'), 'inset 0 0 0 1px var(--a-control-line)');
  assert.equal(decl('.anser-segmented--lg .anser-segmented__pill--on', 'background'), 'var(--a-text)');
  // `sm` and `md` keep their own rules.
  assert.equal(decl('.anser-segmented--sm .anser-segmented__pill', 'padding'), '5px 10px');
  assert.equal(decl('.anser-segmented__pill', 'padding'), '7px 13px');
});
