// BO-924: the divert code as a panel, the Getting live board's at `md` and
// the DivertHelpers board's phone page at `lg`.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Button, CodePanel } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheetText = readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8');
const sheet = parseCss(sheetText);
const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'light provider under an OS-dark root': { osDark: true, providerTheme: 'light' },
  'OS dark, nothing stamped': { osDark: true },
  'nothing stamped, OS light': {},
};
const copy = h(Button, { variant: 'neutral', size: 'sm' }, 'Copy');

test('CodePanel: md draws the label, the code, the sentence and the actions in order, extra attributes on the root', () => {
  const panel = html(
    h(CodePanel, { label: 'Dial this once from your mobile', code: '**61*01214960123**10#', actions: copy, 'data-mode': 'after_no_answer' }, 'Your phone rings for 10 seconds first.'),
  );
  assert.equal(
    panel,
    `<div class="anser-code-panel anser-code-panel--md" data-mode="after_no_answer"><span class="anser-code-panel__label">Dial this once from your mobile</span><span class="anser-code-panel__code">**61*01214960123**10#</span><span class="anser-code-panel__sentence">Your phone rings for 10 seconds first.</span><div class="anser-code-panel__actions">${html(copy)}</div></div>`,
  );
});

test('CodePanel: with no code and no actions, the label and the sentence alone', () => {
  for (const code of [undefined, null]) {
    const panel = html(h(CodePanel, { label: 'This one has no code', code, actions: null }, 'Your provider sets it.'));
    assert.equal(
      panel,
      '<div class="anser-code-panel anser-code-panel--md"><span class="anser-code-panel__label">This one has no code</span><span class="anser-code-panel__sentence">Your provider sets it.</span></div>',
    );
  }
});

test('CodePanel: lg draws the phone page, with no sentence, a className kept', () => {
  const button = h(Button, { variant: 'primary', block: true }, 'Copy the code');
  const panel = html(h(CodePanel, { size: 'lg', label: 'Your code', code: '**21*01214960123#', actions: button, className: 'extra' }));
  assert.equal(
    panel,
    `<div class="anser-code-panel anser-code-panel--lg extra"><span class="anser-code-panel__label">Your code</span><span class="anser-code-panel__code">**21*01214960123#</span><div class="anser-code-panel__actions">${html(button)}</div></div>`,
  );
  assert.doesNotMatch(panel, /__sentence/);
});

test('CodePanel: the Getting live measures at md, the DivertHelpers measures at lg', () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-code-panel', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-code-panel', 'flex-direction', v), 'column');
  assert.equal(ruleValue(sheet, '.anser-code-panel', 'gap', v), '10px');
  assert.equal(ruleValue(sheet, '.anser-code-panel', 'padding', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-code-panel', 'border-radius', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-code-panel__label', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-code-panel__label', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-code-panel__code', 'font-size', v), '24px');
  assert.equal(ruleValue(sheet, '.anser-code-panel__code', 'font-weight', v), '700');
  assert.equal(ruleValue(sheet, '.anser-code-panel__code', 'line-height', v), '1.2');
  assert.equal(ruleValue(sheet, '.anser-code-panel__code', 'font-variant-numeric', v), 'tabular-nums');
  assert.equal(ruleValue(sheet, '.anser-code-panel__code', 'overflow-wrap', v), 'anywhere');
  assert.equal(ruleValue(sheet, '.anser-code-panel__sentence', 'font-size', v), '0.9375rem');
  assert.equal(ruleValue(sheet, '.anser-code-panel__sentence', 'line-height', v), '1.45');
  assert.equal(ruleValue(sheet, '.anser-code-panel__actions', 'flex-wrap', v), 'wrap');
  assert.equal(ruleValue(sheet, '.anser-code-panel__actions', 'gap', v), '8px');
  assert.equal(ruleValue(sheet, '.anser-code-panel--lg', 'gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-code-panel--lg', 'padding', v), '20px');
  assert.equal(ruleValue(sheet, '.anser-code-panel--lg', 'border-radius', v), '20px');
  assert.equal(ruleValue(sheet, '.anser-code-panel--lg .anser-code-panel__code', 'font-size', v), '1.3125rem');
  assert.equal(ruleValue(sheet, '.anser-code-panel--lg .anser-code-panel__code', 'letter-spacing', v), 'normal');
});

test('CodePanel: the wash, the ink and the label in their tokens in every theme', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-code-panel', 'background', t), t.get('--a-accent-wash'), name);
    assert.equal(ruleValue(sheet, '.anser-code-panel', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-code-panel__label', 'color', t), t.get('--a-text-secondary'), name);
  }
});
