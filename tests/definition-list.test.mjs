// BO-963: a definition list, as the Main, Bookings, Calls and Callers boards
// draw a screen's facts, so the app stops drawing its own.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Badge, Definition, DefinitionList } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));
const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'light provider under an OS-dark root': { osDark: true, providerTheme: 'light' },
  'OS dark, nothing stamped': { osDark: true },
  'nothing stamped, OS light': {},
};

test('Definition: a dt and its dd, side by side in the list, with no wrapper', () => {
  assert.equal(
    html(h(Definition, { label: 'Lines' }, '1 call at a time')),
    '<dt class="anser-definition__label">Lines</dt><dd class="anser-definition__value">1 call at a time</dd>',
  );
});

test('Definition: tabular figures on request, and a class and any attribute on the value', () => {
  assert.equal(
    html(h(Definition, { label: 'Number', tabular: true }, '07700 900461')),
    '<dt class="anser-definition__label">Number</dt><dd class="anser-definition__value anser-definition__value--tabular">07700 900461</dd>',
  );
  assert.equal(
    html(h(Definition, { label: 'Booked', className: 'extra', 'data-call-booking': '', id: 'booked' }, 'Wednesday 8:30am')),
    '<dt class="anser-definition__label">Booked</dt><dd class="anser-definition__value extra" data-call-booking="" id="booked">Wednesday 8:30am</dd>',
  );
});

test('Definition: a node for a value, kept whole: a link, a badge', () => {
  assert.equal(
    html(h(Definition, { label: 'Bookable hours' }, 'Your business hours, set on ', h('a', { href: '/app/phone' }, 'Phone and hours'))),
    '<dt class="anser-definition__label">Bookable hours</dt><dd class="anser-definition__value">Your business hours, set on <a href="/app/phone">Phone and hours</a></dd>',
  );
  assert.match(
    html(h(Definition, { label: 'Answered' }, h(Badge, { tone: 'quiet' }, 'Out of hours'))),
    /^<dt class="anser-definition__label">Answered<\/dt><dd class="anser-definition__value"><span class="anser-badge[^"]*">Out of hours<\/span><\/dd>$/,
  );
});

test('DefinitionList: a dl of dt and dd pairs, an auto label column by default, attributes on the list', () => {
  const markup = html(
    h(
      DefinitionList,
      { 'aria-label': 'Your plan', className: 'extra' },
      h(Definition, { key: 'a', label: 'Extra minutes' }, 'On'),
      h(Definition, { key: 'b', label: 'Lines' }, '1 call at a time'),
    ),
  );
  assert.equal(
    markup,
    '<dl class="anser-definition-list extra" aria-label="Your plan"><dt class="anser-definition__label">Extra minutes</dt><dd class="anser-definition__value">On</dd><dt class="anser-definition__label">Lines</dt><dd class="anser-definition__value">1 call at a time</dd></dl>',
  );
  // The Main board's `auto 1fr`: the labels as wide as the longest, the values the rest.
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-definition-list', 'display', v), 'grid');
  assert.equal(ruleValue(sheet, '.anser-definition-list', 'grid-template-columns', v), 'auto minmax(0, 1fr)');
  assert.equal(ruleValue(sheet, '.anser-definition-list', 'margin', v), '0');
});

test("DefinitionList: a fixed label column, in pixels or any length, the Calls and Callers boards' 120px and 96px", () => {
  assert.equal(
    html(h(DefinitionList, { labelWidth: 120 })),
    '<dl class="anser-definition-list" style="grid-template-columns:120px minmax(0, 1fr)"></dl>',
  );
  assert.equal(
    html(h(DefinitionList, { labelWidth: '6rem', style: { marginTop: 4 } })),
    '<dl class="anser-definition-list" style="grid-template-columns:6rem minmax(0, 1fr);margin-top:4px"></dl>',
  );
  // Without a width, no inline columns: the sheet's auto column holds.
  assert.ok(!html(h(DefinitionList, {})).includes('style='));
});

test("DefinitionList: the value-first form, the Bookings board's `1fr auto`, each label kept on its line", () => {
  assert.equal(html(h(DefinitionList, { fit: 'value' })), '<dl class="anser-definition-list anser-definition-list--fit-value"></dl>');
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-definition-list--fit-value', 'grid-template-columns', v), 'minmax(max-content, 1fr) auto');
  // A width is a label-fit list's: the value-first form takes none.
  assert.ok(!html(h(DefinitionList, { fit: 'value', labelWidth: 120 })).includes('style='));
});

test('DefinitionList: each size, 15 by default; at 17 the value is 17px and its label 15px', () => {
  const v = themeVars(sheet, {});
  assert.equal(html(h(DefinitionList, { size: 15 })), '<dl class="anser-definition-list"></dl>');
  assert.equal(html(h(DefinitionList, { size: 13 })), '<dl class="anser-definition-list anser-definition-list--size-13"></dl>');
  assert.equal(html(h(DefinitionList, { size: 17 })), '<dl class="anser-definition-list anser-definition-list--size-17"></dl>');
  assert.equal(ruleValue(sheet, '.anser-definition-list', 'font-size', v), '0.9375rem');
  assert.equal(ruleValue(sheet, '.anser-definition-list--size-13', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-definition-list--size-17', 'font-size', v), '1.0625rem');
  assert.equal(ruleValue(sheet, '.anser-definition-list--size-17 .anser-definition__label', 'font-size', v), '0.9375rem');
});

test("DefinitionList: the boards' gaps, 10px by 16px by default, 8px between pairs and 12px between label and value on request", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-definition-list', 'gap', v), '10px 16px');
  assert.equal(ruleValue(sheet, '.anser-definition-list--rows-8', 'row-gap', v), '8px');
  assert.equal(ruleValue(sheet, '.anser-definition-list--columns-12', 'column-gap', v), '12px');
  assert.equal(html(h(DefinitionList, { rowGap: 10, columnGap: 16 })), '<dl class="anser-definition-list"></dl>');
  assert.equal(
    html(h(DefinitionList, { rowGap: 8, columnGap: 12 })),
    '<dl class="anser-definition-list anser-definition-list--rows-8 anser-definition-list--columns-12"></dl>',
  );
});

test('DefinitionList: a label keeps its words, a value breaks anywhere, tabular figures line up, no dd indent', () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-definition__label', 'overflow-wrap', v), 'break-word');
  assert.equal(ruleValue(sheet, '.anser-definition__value', 'overflow-wrap', v), 'anywhere');
  assert.equal(ruleValue(sheet, '.anser-definition__value--tabular', 'font-variant-numeric', v), 'tabular-nums');
  assert.equal(ruleValue(sheet, '.anser-definition__label', 'margin', v), '0');
  assert.equal(ruleValue(sheet, '.anser-definition__value', 'margin', v), '0');
});

test('DefinitionList: every colour a token, in every theme: the label secondary, the value ink', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-definition__label', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-definition__value', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-definition-list', 'color', t), t.get('--a-text'), name);
    assert.notEqual(t.get('--a-text-secondary'), t.get('--a-text'), name);
  }
  const own = readFileSync(new URL('../src/components/DefinitionList/definition-list.css', import.meta.url), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(own), 'no hex in the list');
});
