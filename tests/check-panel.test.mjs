// BO-923: the divert check as a panel, Getting live's form, with the
// DivertHelpers board's two marks.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { CheckPanel, Icon, Spinner } from '../dist/index.js';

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
const link = (href, words) => h('a', { className: 'anser-btn anser-btn--neutral anser-btn--sm', href }, words);

test('CheckPanel: waiting draws the spinner beside the title and words, a status region with no action', () => {
  const panel = html(h(CheckPanel, { mark: 'waiting', title: 'Waiting for your test call', 'data-check': 'waiting' }, h('span', null, 'Ring it.')));
  assert.equal(
    panel,
    `<div role="status" class="anser-check-panel" data-check="waiting">${html(h(Spinner))}<span class="anser-check-panel__words"><strong class="anser-check-panel__title">Waiting for your test call</strong><span>Ring it.</span></span></div>`,
  );
  assert.doesNotMatch(panel, /__mark|__action/);
});

test('CheckPanel: done draws the tick in its 40px mark, late the alert, each glyph hidden', () => {
  const done = html(h(CheckPanel, { mark: 'done', title: 'Answered' }));
  assert.ok(
    done.includes(`<span class="anser-check-panel__mark anser-check-panel__mark--done">${html(h(Icon, { name: 'check', size: 20, strokeWidth: 2.6 }))}</span>`),
    done,
  );
  const late = html(h(CheckPanel, { mark: 'late', title: 'No call yet' }));
  assert.ok(late.includes(`<span class="anser-check-panel__mark anser-check-panel__mark--late">${html(h(Icon, { name: 'alert', size: 22 }))}</span>`), late);
  for (const p of [done, late]) {
    assert.match(p, /<svg[^>]*aria-hidden="true"/);
    assert.doesNotMatch(p, /anser-spinner/);
  }
});

test('CheckPanel: a list and an action sit in the words in order, the action last', () => {
  const panel = html(
    h(
      CheckPanel,
      { mark: 'late', title: 'No call has reached Anser yet', action: link('mailto:help@example.com', 'Get help'), className: 'extra', id: 'check' },
      h('span', null, 'Three things to try:'),
      h('ul', null, h('li', null, 'One'), h('li', null, 'Two')),
      h('span', null, 'Ring again.'),
    ),
  );
  assert.match(panel, /^<div role="status" class="anser-check-panel extra" id="check">/);
  assert.ok(
    panel.endsWith(
      '<span class="anser-check-panel__words"><strong class="anser-check-panel__title">No call has reached Anser yet</strong><span>Three things to try:</span><ul><li>One</li><li>Two</li></ul><span>Ring again.</span><span class="anser-check-panel__action"><a class="anser-btn anser-btn--neutral anser-btn--sm" href="mailto:help@example.com">Get help</a></span></span></div>',
    ),
    panel,
  );
});

test('CheckPanel: given a second action, only the first is drawn, as its docs say', () => {
  const panel = html(h(CheckPanel, { mark: 'done', title: 'Answered', action: [link('/one', 'First'), link('/two', 'Second')] }));
  assert.equal(panel.match(/__action/g).length, 1);
  assert.match(panel, /href="\/one">First<\/a><\/span><\/span><\/div>$/);
  assert.doesNotMatch(panel, /Second/);
  // Nothing to act on draws no action at all.
  assert.doesNotMatch(html(h(CheckPanel, { mark: 'done', title: 'Answered', action: null })), /__action/);
});

test('CheckPanel: two actions in one fragment still draw one, the first, as an array does (BO-932)', () => {
  const panel = html(h(CheckPanel, { mark: 'done', title: 'Answered', action: h(Fragment, null, link('/one', 'First'), link('/two', 'Second')) }));
  assert.equal(panel.match(/__action/g).length, 1);
  assert.equal(panel.match(/<a /g).length, 1);
  assert.match(panel, /<span class="anser-check-panel__action"><a class="anser-btn anser-btn--neutral anser-btn--sm" href="\/one">First<\/a><\/span><\/span><\/div>$/);
  assert.doesNotMatch(panel, /Second/);
  // A fragment inside a fragment, or inside an array, is looked into the same way.
  const nested = html(h(CheckPanel, { mark: 'done', title: 'Answered', action: [h(Fragment, { key: 'f' }, h(Fragment, null, link('/one', 'First'), link('/two', 'Second')))] }));
  assert.equal(nested.match(/<a /g).length, 1);
  assert.doesNotMatch(nested, /Second/);
  // An empty fragment is nothing to act on.
  assert.doesNotMatch(html(h(CheckPanel, { mark: 'done', title: 'Answered', action: h(Fragment, null) })), /__action/);
});

test('CheckPanel: a role handed in through an untyped spread is dropped, so it stays a status region (BO-932)', () => {
  const untyped = { role: 'alert', 'data-check': 'done' };
  const panel = html(h(CheckPanel, { mark: 'done', title: 'Answered', ...untyped }));
  assert.match(panel, /^<div role="status" class="anser-check-panel" data-check="done">/);
  assert.equal(panel.match(/role=/g).length, 1);
  assert.doesNotMatch(panel, /alert"/);
});

test('CheckPanel: the Getting live measures, the marks in their tokens in every theme', () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-check-panel', 'grid-template-columns', v), '40px minmax(0, 1fr)');
  assert.equal(ruleValue(sheet, '.anser-check-panel', 'gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-check-panel', 'padding', v), '14px 16px');
  assert.equal(ruleValue(sheet, '.anser-check-panel', 'border-radius', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-check-panel__mark', 'width', v), '40px');
  assert.equal(ruleValue(sheet, '.anser-check-panel__mark', 'height', v), '40px');
  assert.equal(ruleValue(sheet, '.anser-check-panel__mark', 'border-radius', v), '999px');
  assert.equal(ruleValue(sheet, '.anser-check-panel__words > ul', 'padding-left', v), '18px');
  assert.equal(ruleValue(sheet, '.anser-check-panel__words > ul', 'gap', v), '4px');
  assert.equal(ruleValue(sheet, '.anser-check-panel__action', 'align-self', v), 'flex-start');
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-check-panel', 'background', t), t.get('--a-surface-sunken'), name);
    assert.equal(ruleValue(sheet, '.anser-check-panel__mark--done', 'background', t), t.get('--a-status-booked-text'), name);
    assert.equal(ruleValue(sheet, '.anser-check-panel__mark--done', 'color', t), t.get('--a-surface'), name);
    assert.equal(ruleValue(sheet, '.anser-check-panel__mark--late', 'background', t), t.get('--a-status-missed-wash'), name);
    assert.equal(ruleValue(sheet, '.anser-check-panel__mark--late', 'color', t), t.get('--a-status-missed-text'), name);
  }
});
