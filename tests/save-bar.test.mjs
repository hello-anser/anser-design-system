// BO-424: the save bar on Ali's canvas Dock board. It is there only while a
// screen has unsaved changes, names how many, and carries an undo and Save.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { SaveBar } from '../dist/index.js';

const h = createElement;
const html = (props) => renderToStaticMarkup(h(SaveBar, props));
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));

const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'light provider under an OS-dark root': { osDark: true, providerTheme: 'light' },
  'OS dark, nothing stamped': { osDark: true },
  'nothing stamped, OS light': {},
};
const DARK = new Set(['dark', 'dark provider under a light root', 'OS dark, nothing stamped']);

test('SaveBar: nothing at all at zero, or at anything that is not a count of one or more', () => {
  for (const changes of [0, -1, Number.NaN, 0.5]) assert.equal(html({ changes }), '', String(changes));
});

test('SaveBar: the count in words, as a status region, so it is read out', () => {
  const one = html({ changes: 1 });
  assert.match(one, /^<div role="status" class="anser-save-bar"/);
  assert.match(one, />1 change</);
  assert.match(html({ changes: 3 }), />3 changes</);
});

test('SaveBar: an undo named "Discard changes" and Save, neither of which submits a form', () => {
  const bar = html({ changes: 2 });
  assert.match(bar, /<button class="anser-btn anser-btn--neutral anser-btn--md anser-btn--icon-only anser-save-bar__discard" type="button" aria-label="Discard changes" title="Discard changes">/);
  assert.match(bar, /<button class="anser-btn anser-btn--primary anser-btn--md" type="button">Save<\/button>/);
  assert.equal(bar.match(/<button/g).length, 2);
});

test('SaveBar: Save carries the screen\'s own words, Publish on Knowledge', () => {
  assert.match(html({ changes: 2, saveLabel: 'Publish' }), />Publish<\/button>/);
});

test('SaveBar: saving disables both buttons; a refusal shows under the count and the count stays', () => {
  const saving = html({ changes: 1, saving: true });
  assert.equal(saving.match(/disabled=""/g).length, 2);
  const refused = html({ changes: 1, message: 'Nothing was saved.' });
  assert.match(refused, />1 change<\/span><span class="anser-save-bar__message">Nothing was saved\.<\/span>/);
  assert.doesNotMatch(html({ changes: 1 }), /anser-save-bar__message/);
  assert.doesNotMatch(html({ changes: 1, message: '' }), /anser-save-bar__message/);
});

test('SaveBar: the board\'s card, 360 by 56 at a 14px radius, white over the page in light and ink-raised in dark', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-save-bar', 'background', v), dark ? '#15173A' : '#FFFFFF', name);
    assert.equal(
      ruleValue(sheet, '.anser-save-bar', 'box-shadow', v),
      dark ? '0 0 0 1px #2A2C4E, 0 8px 24px rgba(0, 0, 0, 0.40)' : '0 0 0 1px #E4E8F0, 0 8px 24px rgba(10, 10, 46, 0.10)',
      name,
    );
    // The undo is the Missed colour, and the refusal is the danger colour.
    assert.equal(ruleValue(sheet, '.anser-save-bar__discard', 'color', v), dark ? '#F2704A' : '#B23A1A', name);
    assert.equal(ruleValue(sheet, '.anser-save-bar__message', 'color', v), dark ? '#F2704A' : '#B23A1A', name);
    assert.equal(ruleValue(sheet, '.anser-save-bar', 'border-radius', v), '14px', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-save-bar', 'width', v), '360px');
  assert.equal(ruleValue(sheet, '.anser-save-bar', 'min-height', v), '56px');
  assert.equal(ruleValue(sheet, '.anser-save-bar__count', 'font-size', v), '0.90625rem');
});
