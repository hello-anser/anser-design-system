// BO-786: the Home board's minutes card, its figure, caption and bar, read
// from the built sheet in every theme context rather than trusted.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Meter } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));

const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'OS dark, nothing stamped': { osDark: true },
};
const DARK = new Set(['dark', 'dark provider under a light root', 'OS dark, nothing stamped']);

test('Meter: the figure, its caption beside it, and a meter a screen reader can read', () => {
  const markup = html(
    h(Meter, {
      label: 'Minutes used',
      value: 312,
      max: 500,
      figure: '312',
      caption: 'of 500 used · resets 1 December',
      valueText: '312 of 500',
    }),
  );
  assert.match(markup, /class="anser-meter"/);
  assert.match(
    markup,
    /<span class="anser-meter__figure">312<\/span><span class="anser-meter__caption">of 500 used · resets 1 December<\/span>/,
  );
  assert.match(markup, /role="meter"/);
  assert.match(markup, /aria-label="Minutes used"/);
  assert.match(markup, /aria-valuemin="0"/);
  assert.match(markup, /aria-valuemax="500"/);
  assert.match(markup, /aria-valuenow="312"/);
  assert.match(markup, /aria-valuetext="312 of 500"/);
  assert.match(markup, /class="anser-meter__fill" style="width:62.4%"/);
});

test('Meter: with no figure or caption it shows the value alone and speaks "value of max"', () => {
  const markup = html(h(Meter, { label: 'Minutes used', value: 40, max: 500 }));
  assert.match(markup, /<span class="anser-meter__figure">40<\/span><\/div>/);
  assert.doesNotMatch(markup, /anser-meter__caption/);
  assert.match(markup, /aria-valuetext="40 of 500"/);
});

test('Meter: the bar is full at the allowance and stays full past it; empty with nothing used', () => {
  const fill = (props) =>
    /anser-meter__fill" style="width:([^"]*)"/.exec(html(h(Meter, { label: 'Minutes used', ...props })))?.[1];
  assert.equal(fill({ value: 500, max: 500 }), '100%');
  assert.equal(fill({ value: 640, max: 500 }), '100%');
  assert.equal(fill({ value: 0, max: 500 }), '0%');
  assert.equal(fill({ value: -3, max: 500 }), '0%');
  assert.equal(fill({ value: 0, max: 0 }), '0%');
  assert.equal(fill({ value: 5, max: 0 }), '100%');
  // Past the allowance the meter's value stays inside its range; the words say the rest.
  const over = html(h(Meter, { label: 'Minutes used', value: 640, max: 500 }));
  assert.match(over, /aria-valuenow="500"/);
  assert.match(over, /aria-valuetext="640 of 500"/);
});

test('Meter: a 34px bold figure, 17px secondary caption, a 10px blue bar on the hairline colour, in every theme', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const dark = DARK.has(name);
    const v = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-meter__figure', 'font-size', v), '2.125rem', name);
    assert.equal(ruleValue(sheet, '.anser-meter__figure', 'font-weight', v), '700', name);
    assert.equal(ruleValue(sheet, '.anser-meter__figure', 'font-variant-numeric', v), 'tabular-nums', name);
    assert.equal(ruleValue(sheet, '.anser-meter__figure', 'color', v), dark ? '#F4F6FC' : '#0A0A2E', name);
    assert.equal(ruleValue(sheet, '.anser-meter__caption', 'font-size', v), '1.0625rem', name);
    assert.equal(ruleValue(sheet, '.anser-meter__caption', 'color', v), dark ? '#A7AEC9' : '#4A4C68', name);
    assert.equal(ruleValue(sheet, '.anser-meter__track', 'height', v), '10px', name);
    assert.equal(ruleValue(sheet, '.anser-meter__track', 'background', v), dark ? '#2A2C4E' : '#E4E8F0', name);
    assert.equal(ruleValue(sheet, '.anser-meter__fill', 'background', v), '#1AA7FE', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-meter__head', 'align-items', v), 'baseline');
  assert.equal(ruleValue(sheet, '.anser-meter__head', 'gap', v), '0.5rem');
  assert.equal(ruleValue(sheet, '.anser-meter', 'gap', v), '1rem');
});
