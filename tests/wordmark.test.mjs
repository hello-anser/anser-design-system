import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { Sidebar, Wordmark } from '../dist/index.js';

const logo = (f) => readFileSync(new URL(`../src/assets/logo/${f}`, import.meta.url), 'utf8');
const decode = (src) => {
  const m = /^data:image\/svg\+xml(;base64)?,(.*)$/s.exec(src);
  assert.ok(m, `not an SVG data URL: ${src.slice(0, 40)}`);
  return m[1] ? Buffer.from(m[2], 'base64').toString('utf8') : decodeURIComponent(m[2]);
};
const render = (props) => renderToStaticMarkup(createElement(Wordmark, props));
const unescape = (s) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
const images = (html) => [...html.matchAll(/<img [^>]*src="([^"]+)"/g)].map((m) => decode(unescape(m[1])));
const textOf = (html) => html.replace(/<[^>]*>/g, '').trim();

const WORDMARKS = [logo('anser-wordmark-gradient.svg'), logo('anser-wordmark-white.svg')];
const ICONS = [logo('anser-app-icon.svg'), logo('anser-app-icon.svg')];

test('the wordmark places the supplied files, the gradient on light and white on dark, and no text', () => {
  const html = render({ size: 28 });
  assert.deepEqual(images(html), WORDMARKS);
  assert.match(html, /class="anser-wordmark__on-light"[^>]*>.*class="anser-wordmark__on-dark"/s);
  assert.equal(textOf(html), '');
  assert.doesNotMatch(textOf(html), /anser/i);
});

test('below 84px wide it places the app icon instead', () => {
  // 16px tall is 79.3px wide at the wordmark's proportions; 17px is 84.3px.
  assert.deepEqual(images(render({ size: 16 })), ICONS);
  assert.deepEqual(images(render({ size: 17 })), WORDMARKS);
  assert.deepEqual(images(render({ variant: 'icon', size: 48 })), ICONS);
  assert.match(render({ size: 16 }), /anser-wordmark--icon/);
});

test('it is drawn at the supplied file\'s own proportions, never stretched', () => {
  for (const file of WORDMARKS) {
    const [, w, h] = /viewBox="[\d.-]+ [\d.-]+ ([\d.]+) ([\d.]+)"/.exec(file);
    const [, pw, ph] = /width="([\d.]+)" height="([\d.]+)"/.exec(render({ size: 100 }));
    assert.ok(Math.abs(pw / ph - w / h) < 0.02, `${pw}x${ph} against ${w}x${h}`);
  }
});

test('sub= and lockup put no words inside the lockup', () => {
  for (const props of [{ size: 22, sub: 'AI RECEPTIONIST' }, { variant: 'lockup', size: 30 }]) {
    const html = render(props);
    assert.equal(textOf(html), '');
    assert.equal(images(html).length, 2);
  }
  const rail = renderToStaticMarkup(createElement(Sidebar, null));
  assert.doesNotMatch(textOf(rail), /anser|RECEPTIONIST/i);
});
