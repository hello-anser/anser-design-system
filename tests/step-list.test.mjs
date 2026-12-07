// BO-787: the Getting live board's steps and its wait, rendered and read from
// the built sheet in every theme context rather than trusted.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Spinner, StepList } from '../dist/index.js';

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

const STEPS = [
  { id: 'knowledge', title: 'Check what it knows', note: 'We read the website.', status: 'done', action: h('a', { href: '/k' }, 'Check it') },
  { id: 'divert', title: 'Divert your phone', note: 'Dial one short code.', status: 'next', action: h('a', { href: '#divert', className: 'anser-btn' }, 'See the code') },
  { id: 'ring', title: 'Ring it', status: 'waiting', action: 'Waiting for your call' },
  { id: 'plan', title: 'Choose your plan', status: 'todo', action: h('a', { href: '/billing' }, 'Choose a plan') },
  { id: 'voice', title: 'Pick a voice', status: 'todo' },
];

test('StepList: an ordered list, each row its mark, title, note and action, a done row saying so', () => {
  const markup = html(h(StepList, { label: 'Steps to get live', steps: STEPS }));
  assert.match(markup, /^<ol class="anser-step-list" aria-label="Steps to get live">/);
  const rows = [...markup.matchAll(/<li class="anser-step-list__step anser-step-list__step--(\w+)" data-status="\1">/g)].map((m) => m[1]);
  assert.deepEqual(rows, ['done', 'next', 'waiting', 'todo', 'todo']);
  // A done row shows a tick and the done words, never its action.
  assert.match(markup, /<span class="anser-step-list__mark" aria-hidden="true">✓<\/span><span class="anser-step-list__words"><span class="anser-step-list__title">Check what it knows<\/span><span class="anser-step-list__note">We read the website.<\/span><\/span><span class="anser-step-list__done">Done<\/span><\/li>/);
  assert.doesNotMatch(markup, /Check it/);
  // The others are numbered by their place.
  assert.match(markup, /aria-hidden="true">2<\/span><span class="anser-step-list__words"><span class="anser-step-list__title">Divert your phone/);
  assert.match(markup, /<span class="anser-step-list__action"><a href="#divert" class="anser-btn">See the code<\/a><\/span>/);
  // A waiting row has the spinner beside its words.
  assert.match(markup, /<span class="anser-step-list__action"><span class="anser-spinner anser-spinner--sm" aria-hidden="true"><\/span>Waiting for your call<\/span>/);
  // No note, no note element; no action on a todo row, no action element.
  assert.match(markup, /<span class="anser-step-list__title">Ring it<\/span><\/span>/);
  assert.match(markup, /<span class="anser-step-list__title">Pick a voice<\/span><\/span><\/li><\/ol>$/);
});

test('StepList: the done words can be the screen’s own', () => {
  const markup = html(h(StepList, { label: 'Steps', steps: [STEPS[0]], doneText: 'Ticked' }));
  assert.match(markup, /<span class="anser-step-list__done">Ticked<\/span>/);
});

test('Spinner: decorative and hidden without a label; an image with its words with one', () => {
  assert.equal(html(h(Spinner)), '<span class="anser-spinner anser-spinner--md" aria-hidden="true"></span>');
  assert.equal(
    html(h(Spinner, { size: 'sm', label: 'Waiting for your call' })),
    '<span class="anser-spinner anser-spinner--sm" role="img" aria-label="Waiting for your call"></span>',
  );
});

test('StepList and Spinner: the board’s sizes and colours, in every theme', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const dark = DARK.has(name);
    const v = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-step-list', 'border-radius', v), '20px', name);
    assert.equal(ruleValue(sheet, '.anser-step-list__step', 'min-height', v), '84px', name);
    assert.equal(ruleValue(sheet, '.anser-step-list__step--next', 'background', v), dark ? '#10203F' : '#E8F5FF', name);
    assert.equal(ruleValue(sheet, '.anser-step-list__mark', 'width', v), '32px', name);
    assert.equal(ruleValue(sheet, '.anser-step-list__title', 'font-size', v), '1.0625rem', name);
    assert.equal(ruleValue(sheet, '.anser-step-list__note', 'font-size', v), '0.9375rem', name);
    assert.equal(ruleValue(sheet, '.anser-step-list__note', 'color', v), dark ? '#A7AEC9' : '#4A4C68', name);
    assert.equal(ruleValue(sheet, '.anser-step-list__done', 'color', v), dark ? '#2BC08F' : '#0A6E4F', name);
    assert.equal(ruleValue(sheet, '.anser-step-list__step--done .anser-step-list__mark', 'background', v), dark ? '#2BC08F' : '#0A6E4F', name);
    assert.equal(ruleValue(sheet, '.anser-spinner', 'border-top-color', v), dark ? '#4FBDFF' : '#0B6FC4', name);
    assert.equal(ruleValue(sheet, '.anser-spinner', 'width', v), '20px', name);
    assert.equal(ruleValue(sheet, '.anser-spinner--sm', 'width', v), '16px', name);
  }
});
