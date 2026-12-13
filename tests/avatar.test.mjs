// BO-919: the AdminTeam board's initials, a 36px circle on the sunken surface.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Avatar } from '../dist/index.js';

const h = createElement;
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

test('Avatar: the initials in a circle, hidden from a screen reader, at the board\'s 36px by default', () => {
  assert.equal(renderToStaticMarkup(h(Avatar, { initials: 'SD' })), '<span class="anser-avatar" aria-hidden="true">SD</span>');
});

test('Avatar: another size sets the circle\'s width and height, and a class is passed through', () => {
  assert.equal(
    renderToStaticMarkup(h(Avatar, { initials: 'AA', size: 44, className: 'team-row__avatar' })),
    '<span class="anser-avatar team-row__avatar" style="width:44px;height:44px" aria-hidden="true">AA</span>',
  );
});

test('Avatar: 36px, a pill, the sunken surface with the words colour in every theme, the letters 13px and 600', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-avatar', 'background', v), dark ? '#06061F' : '#F5F7FB', name);
    assert.equal(ruleValue(sheet, '.anser-avatar', 'color', v), dark ? '#F4F6FC' : '#0A0A2E', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-avatar', 'width', v), '36px');
  assert.equal(ruleValue(sheet, '.anser-avatar', 'height', v), '36px');
  assert.equal(ruleValue(sheet, '.anser-avatar', 'border-radius', v), '999px');
  assert.equal(ruleValue(sheet, '.anser-avatar', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-avatar', 'font-weight', v), '600');
});
