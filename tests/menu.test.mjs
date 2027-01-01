// BO-795: the PhoneHours board's row menu, rendered and read from the built
// sheet in every theme context rather than trusted.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Menu, MenuItem } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));

const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'OS dark, nothing stamped': { osDark: true },
};

const items = [
  h(MenuItem, { key: 'a' }, 'Change who answers'),
  h(MenuItem, { key: 'b', href: '/app/getting-live' }, 'How to divert your phone'),
  h(MenuItem, { key: 'c', tone: 'danger' }, 'Delete phone number'),
];

test('Menu: closed, only the three-dot button, named, collapsed, no list', () => {
  const markup = html(h(Menu, { label: 'Actions for 0121 496 0123' }, items));
  assert.match(
    markup,
    /^<div class="anser-menu"><button type="button" class="anser-menu__trigger" aria-label="Actions for 0121 496 0123" aria-haspopup="menu" aria-expanded="false"><svg/,
  );
  assert.doesNotMatch(markup, /role="menu"|anser-menu__backdrop|Change who answers/);
});

test('Menu: open, the list is a labelled menu the button controls, with its heading and items', () => {
  const markup = html(h(Menu, { label: 'Actions for 0121 496 0123', heading: 'Actions', open: true }, items));
  const controls = markup.match(/aria-expanded="true" aria-controls="([^"]+)"/);
  assert.ok(controls, 'the open button names the list it controls');
  assert.match(markup, new RegExp(`<div id="${controls[1]}" role="menu" aria-label="Actions" class="anser-menu__list">`));
  assert.match(markup, /<div class="anser-menu__backdrop" aria-hidden="true"><\/div>/);
  assert.match(markup, /<span class="anser-menu__heading" aria-hidden="true">Actions<\/span>/);
  assert.match(markup, /<button type="button" role="menuitem" tabindex="-1" class="anser-menu__item">Change who answers<\/button>/);
  assert.match(markup, /<a role="menuitem" tabindex="-1" href="\/app\/getting-live" class="anser-menu__item">How to divert your phone<\/a>/);
  assert.match(markup, /class="anser-menu__item anser-menu__item--danger">Delete phone number<\/button>/);
});

test('Menu: with no heading the list is named by the button label; defaultOpen opens it; start aligns it left', () => {
  const markup = html(h(Menu, { label: 'Actions for the closure', defaultOpen: true, align: 'start' }, items));
  assert.match(markup, /role="menu" aria-label="Actions for the closure" class="anser-menu__list anser-menu__list--start"/);
  assert.doesNotMatch(markup, /anser-menu__heading/);
});

test('Menu: open as a prop wins over defaultOpen', () => {
  assert.doesNotMatch(html(h(Menu, { label: 'Actions', open: false, defaultOpen: true }, items)), /role="menu"/);
});

test('MenuItem: a disabled item is marked and a disabled link has no address', () => {
  const button = html(h(MenuItem, { disabled: true }, 'Detach from your receptionist'));
  assert.match(button, /disabled="" aria-disabled="true"/);
  const link = html(h(MenuItem, { href: '/x', disabled: true }, 'Rename'));
  assert.doesNotMatch(link, /href=/);
  assert.match(link, /aria-disabled="true"/);
});

test('MenuItem: a submit item keeps its type and form', () => {
  assert.match(html(h(MenuItem, { type: 'submit', form: 'detach-1' }, 'Detach')), /<button type="submit" role="menuitem" tabindex="-1" class="anser-menu__item" form="detach-1">/);
});

test('Menu: a 44px button on the sunken surface; the list floats on the bar surface; the danger item is red, in every theme', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-menu__trigger', 'width', v), '44px', name);
    assert.equal(ruleValue(sheet, '.anser-menu__trigger', 'height', v), '44px', name);
    assert.equal(ruleValue(sheet, '.anser-menu__trigger', 'background', v), v.get('--a-surface-sunken'), name);
    assert.equal(ruleValue(sheet, '.anser-menu__list', 'background', v), ruleValue(sheet, '.anser-save-bar', 'background', v), name);
    assert.equal(ruleValue(sheet, '.anser-menu__list', 'width', v), '280px', name);
    assert.equal(ruleValue(sheet, '.anser-menu__list', 'border-radius', v), '14px', name);
    assert.equal(ruleValue(sheet, '.anser-menu__item', 'min-height', v), '44px', name);
    assert.equal(ruleValue(sheet, '.anser-menu__item', 'font-size', v), '0.90625rem', name);
    assert.equal(ruleValue(sheet, '.anser-menu__item--danger', 'color', v), ruleValue(sheet, '.anser-btn--danger', 'color', v), name);
  }
});

test('Menu: the backdrop sits under the list, and the list over the page', () => {
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-menu__backdrop', 'position', v), 'fixed');
  assert.ok(Number(ruleValue(sheet, '.anser-menu__list', 'z-index', v)) > Number(ruleValue(sheet, '.anser-menu__backdrop', 'z-index', v)));
});
