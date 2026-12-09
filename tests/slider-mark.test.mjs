// BO-871: Slider takes a mark, a word under the track at one value between the
// ends; without one its markup is what it always was.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { Slider } from '../dist/index.js';

const h = createElement;
const SPEED = { name: 's', id: 'sp', label: 'Speaking speed', valueText: 'Normal', lo: 'Slower', hi: 'Faster', min: 0, max: 6, defaultValue: 3 };

/** The mark's span, or null. */
function markOf(markup) {
  return /<span class="anser-slider__mark" style="([^"]*)">([^<]*)<\/span>/.exec(markup);
}

test('Slider without a mark: byte for byte as before', () => {
  assert.equal(
    renderToStaticMarkup(h(Slider, SPEED)),
    '<div class="anser-slider"><div class="anser-slider__head"><label class="anser-slider__label" for="sp">Speaking speed</label><span class="anser-slider__value" aria-live="polite">Normal</span></div><input id="sp" type="range" class="anser-slider__input" name="s" min="0" max="6" value="3"/><div class="anser-slider__ends" aria-hidden="true"><span>Slower</span><span>Faster</span></div></div>',
  );
});

test('Slider with a mark: the word between the ends, hidden from a screen reader, at its share of the track', () => {
  const middle = renderToStaticMarkup(h(Slider, { ...SPEED, mark: { at: 3, label: 'Recommended' } }));
  assert.match(
    middle,
    /<div class="anser-slider__ends" aria-hidden="true"><span>Slower<\/span><span class="anser-slider__mark" style="[^"]*">Recommended<\/span><span>Faster<\/span><\/div>/,
  );
  assert.equal(markOf(middle)[1], 'left:50%;transform:translateX(-50%)');
  // The input itself is not moved and posts what it did.
  assert.match(middle, /<input id="sp" type="range" class="anser-slider__input" name="s" min="0" max="6" value="3"\/>/);

  // Both ends: the word sits inside the track, never past it.
  assert.equal(markOf(renderToStaticMarkup(h(Slider, { ...SPEED, mark: { at: 0, label: 'Low' } })))[1], 'left:0%;transform:translateX(-0%)');
  assert.equal(markOf(renderToStaticMarkup(h(Slider, { ...SPEED, mark: { at: 6, label: 'High' } })))[1], 'left:100%;transform:translateX(-100%)');
  // A share between steps, and a mark outside the range held at the end.
  assert.equal(markOf(renderToStaticMarkup(h(Slider, { ...SPEED, max: 4, mark: { at: 1, label: 'x' } })))[1], 'left:25%;transform:translateX(-25%)');
  assert.equal(markOf(renderToStaticMarkup(h(Slider, { ...SPEED, mark: { at: 9, label: 'x' } })))[1], 'left:100%;transform:translateX(-100%)');
  // With no min or max given, the range input's own 0 to 100.
  assert.equal(markOf(renderToStaticMarkup(h(Slider, { name: 'v', mark: { at: 30, label: 'x' } })))[1], 'left:30%;transform:translateX(-30%)');
});

test('Slider with a mark and no end words still draws the mark, hidden from a screen reader', () => {
  const markup = renderToStaticMarkup(h(Slider, { name: 'v', min: 0, max: 4, mark: { at: 2, label: 'Recommended' } }));
  assert.match(markup, /<div class="anser-slider__ends" aria-hidden="true"><span><\/span><span class="anser-slider__mark"[^>]*>Recommended<\/span><span><\/span><\/div>/);
});

test('Slider mark CSS: placed absolutely under the track, tokens only', () => {
  const css = readFileSync(new URL('../src/components/Slider/slider.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/);
  const sheet = readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8');
  assert.match(sheet, /\.anser-slider__mark \{[^}]*position: absolute/);
  assert.match(sheet, /\.anser-slider__ends \{[^}]*position: relative/);
});
