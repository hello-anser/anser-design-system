// BO-806: the Sign up board's terms box and the Sign-up steps board's marks,
// rendered and read from the built sheet in every theme context.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Checkbox, Steps } from '../dist/index.js';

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
const SIGN_UP = ['Your details', 'Your plan', 'Payment', 'Ready'];

test('Checkbox: a real checkbox inside its label, posting its name, with its words and links', () => {
  const markup = html(
    h(Checkbox, { name: 'terms', required: true }, 'I agree to the ', h('a', { href: '/terms' }, 'terms'), '.'),
  );
  assert.equal(
    markup,
    '<label class="anser-checkbox"><input name="terms" required="" type="checkbox" class="anser-checkbox__box"/>' +
      '<span class="anser-checkbox__words">I agree to the <a href="/terms">terms</a>.</span></label>',
  );
});

test('Checkbox: a class is added beside its own, and the type cannot be changed', () => {
  const markup = html(h(Checkbox, { className: 'mine', name: 'x', type: 'text' }, 'Words'));
  assert.match(markup, /^<label class="anser-checkbox mine"><input name="x" type="checkbox" class="anser-checkbox__box"\/>/);
});

test('Steps: an ordered list, the steps before the current one done, the current one marked', () => {
  const markup = html(h(Steps, { label: 'Sign-up steps', steps: SIGN_UP, current: 2 }));
  assert.match(markup, /^<ol class="anser-steps" aria-label="Sign-up steps" style="grid-template-columns:repeat\(4, minmax\(0, 1fr\)\)">/);
  const states = [...markup.matchAll(/<li class="anser-steps__step anser-steps__step--(\w+)"/g)].map((m) => m[1]);
  assert.deepEqual(states, ['done', 'current', 'todo', 'todo']);
  assert.match(markup, /anser-steps__step--done"><span class="anser-steps__mark" aria-hidden="true">✓<\/span><span class="anser-steps__name">Your details<\/span>/);
  assert.match(markup, /anser-steps__step--current" aria-current="step"><span class="anser-steps__mark" aria-hidden="true">2<\/span><span class="anser-steps__name">Your plan<\/span>/);
  assert.match(markup, /anser-steps__step--todo"><span class="anser-steps__mark" aria-hidden="true">4<\/span><span class="anser-steps__name">Ready<\/span><\/li><\/ol>$/);
  assert.equal((markup.match(/aria-current/g) ?? []).length, 1);
});

test('Steps: on the first step nothing is done', () => {
  const markup = html(h(Steps, { label: 'Sign-up steps', steps: SIGN_UP, current: 1 }));
  assert.doesNotMatch(markup, /--done/);
  assert.match(markup, /anser-steps__step--current" aria-current="step"><span class="anser-steps__mark" aria-hidden="true">1</);
});

test('Checkbox and Steps: the boards’ sizes and colours, in every theme', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const dark = DARK.has(name);
    const v = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-checkbox', 'min-height', v), '44px', name);
    assert.equal(ruleValue(sheet, '.anser-checkbox', 'font-size', v), '0.90625rem', name);
    assert.equal(ruleValue(sheet, '.anser-checkbox__box', 'width', v), '20px', name);
    assert.equal(ruleValue(sheet, '.anser-checkbox__box', 'accent-color', v), dark ? '#4FBDFF' : '#0E86DA', name);
    assert.equal(ruleValue(sheet, '.anser-steps__mark', 'width', v), '28px', name);
    assert.equal(ruleValue(sheet, '.anser-steps__step--done .anser-steps__mark', 'background', v), dark ? '#2BC08F' : '#0A6E4F', name);
    assert.equal(ruleValue(sheet, '.anser-steps__step--current .anser-steps__mark', 'background', v), dark ? '#F4F6FC' : '#0A0A2E', name);
    assert.equal(ruleValue(sheet, '.anser-steps__name', 'font-size', v), '0.8125rem', name);
    assert.equal(ruleValue(sheet, '.anser-steps__name', 'color', v), dark ? '#A7AEC9' : '#5C6280', name);
  }
});
