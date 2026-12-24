// BO-790 and BO-791: the Knowledge board's tabs and the RulesDrawers board's
// side sheet, rendered and read from the built sheet in every theme context
// rather than trusted.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Button, Drawer, Tab, Tabs } from '../dist/index.js';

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

test('Drawer: nothing while closed', () => {
  assert.equal(html(h(Drawer, { open: false, title: 'Angry caller' }, 'fields')), '');
});

test('Drawer: a labelled dialog at the right edge, its heading, sentence, close button, fields and footer', () => {
  const markup = html(
    h(
      Drawer,
      {
        open: true,
        title: 'Angry caller',
        description: 'How your receptionist handles a caller who is angry or upset.',
        footer: h(Button, { variant: 'primary' }, 'Save'),
      },
      h('p', null, 'fields'),
    ),
  );
  assert.match(markup, /^<div class="anser-drawer"><div class="anser-drawer__scrim"><\/div><aside role="dialog" aria-modal="true" aria-label="Angry caller" class="anser-drawer__panel" style="width:520px" tabindex="-1">/);
  assert.match(markup, /<h2 class="anser-drawer__title">Angry caller<\/h2><p class="anser-drawer__description">How your receptionist handles a caller who is angry or upset.<\/p>/);
  assert.match(markup, /<button type="button" class="anser-drawer__close" aria-label="Close">/);
  assert.match(markup, /<div class="anser-drawer__body"><p>fields<\/p><\/div><div class="anser-drawer__footer"><button/);
});

test('Drawer: no sentence and no footer draws neither; the close label and width are the caller’s', () => {
  const markup = html(h(Drawer, { open: true, title: 'Pronunciation', closeLabel: 'Close pronunciation', width: 600 }));
  assert.doesNotMatch(markup, /anser-drawer__description|anser-drawer__footer/);
  assert.match(markup, /aria-label="Close pronunciation"/);
  assert.match(markup, /style="width:600px"/);
});

test('Drawer: the sheet floats on the bar surface, in both themes', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const surface = ruleValue(sheet, '.anser-drawer__panel', 'background', v);
    assert.equal(surface, DARK.has(name) ? ruleValue(sheet, '.anser-save-bar', 'background', v) : '#FFFFFF', name);
    assert.equal(ruleValue(sheet, '.anser-drawer__title', 'font-size', v), '1.6875rem', name);
  }
  assert.equal(ruleValue(sheet, '.anser-drawer__close', 'width', themeVars(sheet, CONTEXTS.light)), '44px');
});

test('Tabs: a labelled nav of links, the current one marked as the page, counts in brackets', () => {
  const markup = html(
    h(
      Tabs,
      { label: 'Knowledge' },
      h(Tab, { href: '?tab=questions', current: true, count: 4 }, 'Questions to answer'),
      h(Tab, { href: '?tab=details' }, 'Business details'),
    ),
  );
  assert.equal(
    markup,
    '<nav aria-label="Knowledge" class="anser-tabs">' +
      '<a href="?tab=questions" aria-current="page" class="anser-tabs__tab anser-tabs__tab--current">Questions to answer<span class="anser-tabs__count">(4)</span></a>' +
      '<a href="?tab=details" class="anser-tabs__tab">Business details</a>' +
      '</nav>',
  );
});

test('Tabs: the current tab is ink with the blue mark under it; the others grey, in both themes', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-tabs__tab--current', 'box-shadow', v), 'inset 0 -2px 0 #1AA7FE', name);
    assert.notEqual(
      ruleValue(sheet, '.anser-tabs__tab', 'color', v),
      ruleValue(sheet, '.anser-tabs__tab--current', 'color', v),
      name,
    );
  }
});
