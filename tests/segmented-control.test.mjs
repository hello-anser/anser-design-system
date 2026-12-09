// BO-870: SegmentedControl takes a name, and is then a radio group a plain
// form posts; without one its markup is what it always was.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { SegmentedControl } from '../dist/index.js';

const h = createElement;
const WINDOWS = [
  { label: 'Any time', value: 'any' },
  { label: 'In your hours', value: 'in_hours' },
  { label: 'Out of hours', value: 'out_of_hours' },
];

test('SegmentedControl without a name: the pill buttons, byte for byte as before', () => {
  assert.equal(
    renderToStaticMarkup(h(SegmentedControl, { options: WINDOWS.slice(0, 2), defaultValue: 'any' })),
    '<div role="group" class="anser-segmented anser-segmented--md"><button type="button" aria-pressed="true" class="anser-segmented__pill anser-segmented__pill--on">Any time</button><button type="button" aria-pressed="false" class="anser-segmented__pill">In your hours</button></div>',
  );
  assert.equal(
    renderToStaticMarkup(
      h(SegmentedControl, {
        size: 'sm',
        className: 'x',
        options: [
          { label: 'Today', value: 't' },
          { label: '7 days', value: '7' },
        ],
        value: '7',
      }),
    ),
    '<div role="group" class="anser-segmented anser-segmented--sm x"><button type="button" aria-pressed="false" class="anser-segmented__pill">Today</button><button type="button" aria-pressed="true" class="anser-segmented__pill anser-segmented__pill--on">7 days</button></div>',
  );
  // A label or hint without a name changes nothing.
  assert.equal(
    renderToStaticMarkup(h(SegmentedControl, { options: WINDOWS.slice(0, 2), defaultValue: 'any', label: 'Hand over', hint: 'Read against your hours.' })),
    renderToStaticMarkup(h(SegmentedControl, { options: WINDOWS.slice(0, 2), defaultValue: 'any' })),
  );
});

test('SegmentedControl with a name: a fieldset of radios under that name, the default checked, legend and hint', () => {
  const markup = renderToStaticMarkup(
    h(SegmentedControl, {
      name: 'window',
      label: 'Hand over',
      hint: 'Read against your opening hours.',
      defaultValue: 'in_hours',
      options: WINDOWS,
    }),
  );
  assert.equal(
    markup,
    '<fieldset class="anser-segmented-field"><legend class="anser-segmented-field__label">Hand over</legend>' +
      '<div class="anser-segmented anser-segmented--md">' +
      '<label class="anser-segmented__pill anser-segmented__pill--radio"><input type="radio" class="anser-segmented__input" name="window" value="any"/>Any time</label>' +
      '<label class="anser-segmented__pill anser-segmented__pill--radio"><input type="radio" class="anser-segmented__input" name="window" checked="" value="in_hours"/>In your hours</label>' +
      '<label class="anser-segmented__pill anser-segmented__pill--radio"><input type="radio" class="anser-segmented__input" name="window" value="out_of_hours"/>Out of hours</label>' +
      '</div><span class="anser-segmented-field__hint">Read against your opening hours.</span></fieldset>',
  );
  // React writes `checked` before `value`; what matters is the one checked radio is the default.
  assert.equal((markup.match(/checked=""/g) ?? []).length, 1);
  // No button: a pill can never submit the form it sits in.
  assert.doesNotMatch(markup, /<button/);
});

test('SegmentedControl with a name follows `value` when controlled, and draws no legend or hint it was not given', () => {
  const markup = renderToStaticMarkup(
    h(SegmentedControl, { name: 'range', value: 'out_of_hours', defaultValue: 'any', options: WINDOWS, size: 'sm', className: 'mine', onChange: () => {} }),
  );
  assert.match(markup, /^<fieldset class="anser-segmented-field mine"><div class="anser-segmented anser-segmented--sm">/);
  assert.equal((markup.match(/checked=""/g) ?? []).length, 1);
  assert.match(markup, /<input [^>]*checked=""[^>]*value="out_of_hours"\/>/);
  assert.doesNotMatch(markup, /<legend|anser-segmented-field__hint/);
});

test('SegmentedControl with a name and no default checks nothing, so the form posts nothing until a pick', () => {
  const markup = renderToStaticMarkup(h(SegmentedControl, { name: 'window', options: WINDOWS }));
  assert.doesNotMatch(markup, /checked/);
  assert.equal((markup.match(/type="radio"/g) ?? []).length, 3);
});

test('SegmentedControl CSS: the chosen pill drawn from :checked, the radio hidden, tokens only', () => {
  const css = readFileSync(new URL('../src/components/SegmentedControl/segmented-control.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/);
  const sheet = readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8');
  assert.match(sheet, /\.anser-segmented__pill--radio:has\(> \.anser-segmented__input:checked\)/);
  assert.match(sheet, /\.anser-segmented__pill--radio:has\(> \.anser-segmented__input:focus-visible\)/);
  assert.match(sheet, /\.anser-segmented__input \{[^}]*opacity: 0/);
});
