// BO-934: the Main board's live chip dot, an 8px circle in a status token.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { StatusDot } from '../dist/index.js';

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

test('StatusDot: booked by default, missed when asked, each hidden from a screen reader', () => {
  assert.equal(html(h(StatusDot)), '<span class="anser-status-dot" aria-hidden="true"></span>');
  assert.equal(html(h(StatusDot, { tone: 'booked' })), '<span class="anser-status-dot" aria-hidden="true"></span>');
  assert.equal(html(h(StatusDot, { tone: 'missed' })), '<span class="anser-status-dot anser-status-dot--missed" aria-hidden="true"></span>');
});

test('StatusDot: an extra attribute and a class go on the dot, and it stays hidden whatever it is handed', () => {
  assert.equal(
    html(h(StatusDot, { tone: 'missed', className: 'chip-dot', 'data-status': 'forwarding', 'aria-hidden': false })),
    '<span class="anser-status-dot anser-status-dot--missed chip-dot" data-status="forwarding" aria-hidden="true"></span>',
  );
});

test("StatusDot: the Main board's 8px circle, the booked text colour, and the missed text colour, in every theme", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-status-dot', 'width', v), '8px');
  assert.equal(ruleValue(sheet, '.anser-status-dot', 'height', v), '8px');
  assert.equal(ruleValue(sheet, '.anser-status-dot', 'border-radius', v), '999px');
  assert.equal(ruleValue(sheet, '.anser-status-dot', 'flex', v), 'none');
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-status-dot', 'background', t), t.get('--a-status-booked-text'), name);
    assert.equal(ruleValue(sheet, '.anser-status-dot--missed', 'background', t), t.get('--a-status-missed-text'), name);
    assert.notEqual(t.get('--a-status-booked-text'), t.get('--a-status-missed-text'), name);
  }
});
