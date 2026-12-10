// BO-879: Icon, the boards' glyphs, and SegmentedControl's `lg` size, the
// SignUpPlan board's monthly or yearly switch.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { Icon, ICONS, ICON_NAMES, SegmentedControl } from '../dist/index.js';
import { parseCss } from './css.mjs';

const h = createElement;
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));
const rule = (selector) => sheet.filter((r) => !r.media && r.selectors.includes(selector));
const decl = (selector, prop) => rule(selector).flatMap((r) => r.decls).find(([p]) => p === prop)?.[1];

test('the set holds the seven glyphs the sign-up boards draw', () => {
  assert.deepEqual(ICON_NAMES, ['mail', 'clock', 'message', 'check', 'shield-check', 'lock', 'arrow-right']);
});

test('every name renders one stroked path in currentColor, hidden from a screen reader', () => {
  for (const name of ICON_NAMES) {
    const markup = renderToStaticMarkup(h(Icon, { name }));
    assert.equal(
      markup,
      `<svg class="anser-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${ICONS[name].stroke}" stroke-linecap="round" stroke-linejoin="round" focusable="false" data-icon="${name}" aria-hidden="true"><path d="${ICONS[name].d}"></path></svg>`,
      name,
    );
    assert.doesNotMatch(markup, /#[0-9a-f]{3,8}\b/i, `${name} carries a hex colour`);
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
  assert.equal(decl('.anser-icon--link', 'color'), 'var(--a-text-link)');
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
