// BO-981: a leading slot inside the field, for the search boards' magnifier
// (`Calls.dc.html` line 24, `VoiceLibrary.dc.html` line 28): 18px, in the
// secondary colour, 8px before the text inside the field's 14px padding.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Button, Icon, Input } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));
const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'OS dark, nothing stamped': { osDark: true },
};
const MAGNIFIER =
  '<svg class="anser-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" focusable="false" data-icon="search" aria-hidden="true"><path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4"></path></svg>';

test('Input: start is drawn before the field, inside its control, and the field keeps its name', () => {
  const markup = html(h(Input, { start: h(Icon, { name: 'search' }), type: 'search', 'aria-label': 'Search calls', name: 'q', placeholder: 'Search calls' }));
  assert.equal(
    markup,
    '<label class="anser-input anser-input--with-start"><span class="anser-input__control">' +
      `<span class="anser-input__start">${MAGNIFIER}</span>` +
      '<input class="anser-input__field" type="search" aria-label="Search calls" name="q" placeholder="Search calls"/>' +
      '</span></label>',
  );
});

test('Input: start beside end, each in its own slot, the start first and the end last', () => {
  const markup = html(h(Input, { start: h(Icon, { name: 'search' }), end: h(Button, { type: 'button', variant: 'ghost' }, 'Clear'), 'aria-label': 'Search voices' }));
  assert.match(
    markup,
    /^<label class="anser-input anser-input--with-end anser-input--with-start"><span class="anser-input__control"><span class="anser-input__start"><svg[^>]*data-icon="search"[^>]*>.*<\/svg><\/span><input class="anser-input__field" aria-label="Search voices"\/><span class="anser-input__end"><button[^>]*>Clear<\/button><\/span><\/span><\/label>$/,
  );
});

test('Input: with neither start nor end the markup is unchanged; end alone as before', () => {
  assert.equal(html(h(Input, { 'aria-label': 'Business name', name: 'name' })), '<label class="anser-input"><input class="anser-input__field" aria-label="Business name" name="name"/></label>');
  const endOnly = html(h(Input, { end: 'x', 'aria-label': 'Password' }));
  assert.equal(endOnly, '<label class="anser-input anser-input--with-end"><span class="anser-input__control"><input class="anser-input__field" aria-label="Password"/><span class="anser-input__end">x</span></span></label>');
});

test('Input: the start sits inside the 14px padding, the text 8px after its 18px, in the secondary colour', () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-input__start', 'position', v), 'absolute');
  assert.equal(ruleValue(sheet, '.anser-input__start', 'left', v), '14px');
  assert.equal(ruleValue(sheet, '.anser-input__start', 'top', v), '0');
  assert.equal(ruleValue(sheet, '.anser-input__start', 'bottom', v), '0');
  assert.equal(ruleValue(sheet, '.anser-input__start', 'align-items', v), 'center');
  assert.equal(ruleValue(sheet, '.anser-input__start', 'pointer-events', v), 'none');
  // 14px of padding, the 18px magnifier and 8px before the text.
  assert.equal(ruleValue(sheet, '.anser-input--with-start .anser-input__field', 'padding-left', v), `${14 + 18 + 8}px`);
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-input__start', 'color', t), t.get('--a-text-secondary'), name);
  }
  const own = readFileSync(new URL('../src/components/Input/input.css', import.meta.url), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(own), 'no hex in the field');
});
