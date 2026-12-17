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
  // BO-910: the Sidebar board's nav glyphs (its bookings, knowledge and phone
  // and hours glyphs are `calendar`, `book` and `clock`), the Rules board's
  // row chevron, and the DivertHelpers board's alert and copy glyphs.
  home: ['M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z', 1.75],
  phone: ['M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', 1.75],
  people: [
    'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7.5M19 14a5 5 0 0 1 3 5v2',
    1.75,
  ],
  bubble: ['M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z', 1.75],
  checklist: ['M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2', 1.75],
  sliders: ['M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4', 1.75],
  card: ['M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4', 1.75],
  gear: [
    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
    1.75,
  ],
  'chevron-right': ['M9 6l6 6-6 6', 1.75],
  alert: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v5M12 16v.5', 1.9],
  copy: [
    'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
    1.9,
  ],
  // BO-933: the GettingLive board's Scan it and Test call glyphs (its Copy is `copy`).
  qr: ['M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2', 1.9],
  headset: [
    'M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2zM20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2zM17 18a4 4 0 0 1-4 3h-1',
    1.9,
  ],
  // BO-915: the AdminSidebar board's staff rail glyphs (its Team glyph is
  // `people`, its lock `lock`) and the staff boards' back arrow.
  building: ['M4 20V6a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v14M14 10h5a1 1 0 0 1 1 1v9M3 20h18M8 9h2M8 13h2M8 17h2', 1.75],
  screen: ['M5 4h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 20h8M12 16v4M10.5 8v4l3.5-2z', 1.75],
  pulse: ['M3 12h4l2-6 4 12 2-6h6', 1.75],
  toggle: ['M8 7h8a4 4 0 0 1 0 8H8a4 4 0 0 1 0-8zM16 11h.01M5 19h14', 1.75],
  'chevron-left': ['M15 6l-6 6 6 6', 2],
  // BO-976: the Receptionist board's "Browse voices" waveform.
  voices: ['M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4', 1.75],
  // BO-981: the Calls and Voice library boards' search magnifier.
  search: ['M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4', 1.75],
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

test("the Sidebar's glyphs draw at 20px in the rail and 22px in the bar, every one at the rail's 1.75", () => {
  const NAV = ['home', 'phone', 'calendar', 'people', 'bubble', 'book', 'checklist', 'sliders', 'clock', 'card', 'gear'];
  for (const size of [20, 22]) {
    for (const name of NAV) {
      // `clock` is 1.9 beside a line of words; the rail draws it at 1.75.
      const markup = renderToStaticMarkup(h(Icon, { name, size, strokeWidth: 1.75 }));
      assert.equal(
        markup,
        `<svg class="anser-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false" data-icon="${name}" aria-hidden="true"><path d="${GLYPHS[name][0]}"></path></svg>`,
        `${name} at ${size}`,
      );
    }
  }
});

test("the staff rail's glyphs draw at 20px at 1.75, and the back arrow at 18px at 2", () => {
  for (const name of ['building', 'screen', 'pulse', 'toggle', 'people']) {
    const markup = renderToStaticMarkup(h(Icon, { name, size: 20, strokeWidth: 1.75 }));
    assert.equal(
      markup,
      `<svg class="anser-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false" data-icon="${name}" aria-hidden="true"><path d="${GLYPHS[name][0]}"></path></svg>`,
      name,
    );
  }
  assert.equal(
    renderToStaticMarkup(h(Icon, { name: 'chevron-left', size: 18 })),
    '<svg class="anser-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false" data-icon="chevron-left" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>',
  );
});

test("the GettingLive board's divert and Hear it first actions draw at 18px at 1.9: copy, qr and headset", () => {
  for (const name of ['copy', 'qr', 'headset']) {
    assert.equal(
      renderToStaticMarkup(h(Icon, { name, size: 18 })),
      `<svg class="anser-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" focusable="false" data-icon="${name}" aria-hidden="true"><path d="${GLYPHS[name][0]}"></path></svg>`,
      name,
    );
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
