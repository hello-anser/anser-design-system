// BO-925: a link drawn as a button. The app wrote `anser-btn` classes on its
// own anchors because `Button` draws only a `<button>`; `ButtonLink` draws
// the `<a href>` with exactly the classes `Button` draws for the same props,
// so a restyled or renamed button carries every such link with it.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Button, ButtonLink } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));
const classOf = (markup) => /class="([^"]*)"/.exec(markup)[1];

const VARIANTS = ['primary', 'neutral', 'ghost', 'danger', 'danger-solid'];
const SIZES = ['sm', 'md'];

test("ButtonLink: in every variant and size, block or not, an <a href> with exactly Button's classes", () => {
  for (const variant of VARIANTS) {
    for (const size of SIZES) {
      for (const block of [false, true]) {
        const props = { variant, size, block };
        const link = html(h(ButtonLink, { ...props, href: '/app/calls' }, 'See every call'));
        const button = html(h(Button, props, 'See every call'));
        assert.match(link, /^<a /, `${variant} ${size} ${block}: an anchor`);
        assert.match(link, /href="\/app\/calls"/);
        assert.equal(classOf(link), classOf(button), `${variant} ${size} ${block}: Button's classes`);
        assert.match(link, />See every call<\/a>$/);
      }
    }
  }
});

test('ButtonLink: the defaults are neutral and md, as Button\'s, and the class comes before the href', () => {
  assert.equal(
    html(h(ButtonLink, { href: '/app/billing' }, 'See billing')),
    '<a class="anser-btn anser-btn--neutral anser-btn--md" href="/app/billing">See billing</a>',
  );
  assert.equal(classOf(html(h(ButtonLink, { href: '/app/billing' }, 'x'))), classOf(html(h(Button, null, 'x'))));
});

test('ButtonLink: data-, aria-, target and rel pass through, and a className is kept after the button classes', () => {
  const link = html(
    h(
      ButtonLink,
      { variant: 'primary', href: 'tel:+441214960123', 'data-ring-back': '', 'aria-describedby': 'who', target: '_blank', rel: 'noopener', className: 'extra' },
      'Ring Sarah back',
    ),
  );
  assert.equal(
    link,
    '<a class="anser-btn anser-btn--primary anser-btn--md extra" href="tel:+441214960123" data-ring-back="" aria-describedby="who" target="_blank" rel="noopener">Ring Sarah back</a>',
  );
});

test('ButtonLink: an icon leads the words, as on Button, and an icon-only link is the 44px square', () => {
  const icon = h('span', null, '↻');
  const link = html(h(ButtonLink, { href: '/app/knowledge', icon }, 'Read the website again'));
  const button = html(h(Button, { icon }, 'Read the website again'));
  assert.equal(classOf(link), classOf(button));
  assert.match(link, /^<a [^>]*><span class="anser-btn__icon" aria-hidden="true"><span>↻<\/span><\/span>Read the website again<\/a>$/);

  const square = html(h(ButtonLink, { href: '/app', icon, 'aria-label': 'Back to Home' }));
  assert.equal(classOf(square), classOf(html(h(Button, { icon, 'aria-label': 'Back to Home' }))));
  assert.match(square, /anser-btn--icon-only/);
  assert.match(html(h(ButtonLink, { href: '/app', icon, 'aria-labelledby': 'home-title' })), /anser-btn--icon-only/);
});

test('ButtonLink: an icon-only link with no aria-label is refused, as an icon-only button is', () => {
  const icon = h('span', null, '↻');
  assert.throws(() => html(h(ButtonLink, { href: '/app', icon })), /ButtonLink: an icon-only link needs an aria-label/);
  assert.throws(() => html(h(ButtonLink, { href: '/app', icon, 'aria-label': '  ' })), /aria-label/);
  assert.throws(() => html(h(ButtonLink, { href: '/app', icon }, ' ')), /icon-only link/);
  assert.throws(() => html(h(Button, { icon })), /Button: an icon-only button needs an aria-label/);
});

test('ButtonLink: a danger-solid link with no words is refused, as a danger-solid button is', () => {
  assert.throws(() => html(h(ButtonLink, { href: '#', variant: 'danger-solid' })), /danger-solid link needs words/);
  assert.match(html(h(ButtonLink, { href: '#', variant: 'danger-solid' }, 'Yes, delete it')), /Yes, delete it/);
});

test('ButtonLink: no underline, and the button rules colour it, in light and dark', () => {
  for (const ctx of [{}, { rootTheme: 'dark', providerTheme: 'dark' }]) {
    const v = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-btn', 'text-decoration', v), 'none');
    assert.ok(ruleValue(sheet, '.anser-btn--neutral', 'color', v));
    assert.ok(ruleValue(sheet, '.anser-btn--primary', 'background', v));
  }
});
