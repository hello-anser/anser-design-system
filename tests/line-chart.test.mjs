// BO-875: LineChart, the Home board's "Calls, last 14 days": ticks, a line
// and its fill, a dot per point with its tip on hover and focus, labels, and
// the summary a screen reader names the chart by. Read from the built bundle
// and the built sheet in every theme context, never trusted.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { LineChart } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheetText = readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8');
const sheet = parseCss(sheetText);

const COUNTS = [4, 6, 5, 7, 3, 2, 1, 6, 8, 5, 6, 4, 0, 5];
const DAYS = ['Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'];
const DATA = COUNTS.map((n, i) => ({
  label: DAYS[i].charAt(0),
  value: n,
  tip: `${n} ${n === 1 ? 'call' : 'calls'} · ${DAYS[i]} ${5 + i} Nov`,
}));
const SUMMARY = 'Calls a day for the last 14 days. Lowest 0, highest 8, today 5, total 62.';

const all = (re, s) => [...s.matchAll(re)];

test('LineChart: the chart is one image named by the summary', () => {
  const markup = html(h(LineChart, { data: DATA, highlight: 13, summary: SUMMARY }));
  assert.match(markup, /^<div class="anser-line-chart"/);
  const named = all(/role="img" aria-label="([^"]*)"/g, markup).map((m) => m[1]);
  // The drawing first, then one per point.
  assert.equal(named[0], SUMMARY);
  assert.match(markup, /<svg class="anser-line-chart__drawing" role="img" aria-label="Calls a day[^"]*" viewBox="0 0 1400 172" preserveAspectRatio="none"/);
});

test('LineChart: a point per day, each focusable, named by its tip, its tip as the dot\'s title and as text', () => {
  const markup = html(h(LineChart, { data: DATA, highlight: 13, summary: SUMMARY }));
  const points = all(/<span class="(anser-line-chart__point[^"]*)" tabindex="0" role="img" aria-label="([^"]*)" style="([^"]*)">(.*?)<\/span><\/span>/g, markup);
  assert.equal(points.length, 14);
  points.forEach((p, i) => {
    assert.equal(p[2], DATA[i].tip);
    assert.match(p[4], new RegExp(`<title>${DATA[i].tip}</title>`));
    assert.match(p[4], new RegExp(`<span class="anser-line-chart__tip" aria-hidden="true">${DATA[i].tip}$`));
  });
  // Today alone is the highlight; it is drawn larger.
  assert.deepEqual(
    points.map((p, i) => (p[1].includes('--highlight') ? i : -1)).filter((i) => i >= 0),
    [13],
  );
  assert.match(points[13][4], /<circle cx="10" cy="10" r="7"/);
  assert.match(points[0][4], /<circle cx="10" cy="10" r="5"/);
  // The tip leans inwards at both ends.
  assert.match(points[0][1], /--start/);
  assert.match(points[1][1], /--start/);
  assert.doesNotMatch(points[2][1], /--start|--end/);
  assert.match(points[12][1], /--end/);
  assert.match(points[13][1], /--end/);
  // Placed across the plot at its share, and down at its value: ticks 0 to 8, 142px of scale under 30px of room.
  assert.equal(points[0][3], 'left:3.57%;top:101px');
  assert.equal(points[8][3], 'left:60.71%;top:30px');
  assert.equal(points[12][3], 'left:89.29%;top:172px');
});

test('LineChart: one label per point, today\'s in bold, hidden from a screen reader', () => {
  const markup = html(h(LineChart, { data: DATA, highlight: 13, summary: SUMMARY }));
  const x = /<div class="anser-line-chart__x" aria-hidden="true" style="grid-template-columns:repeat\(14, minmax\(0, 1fr\)\)">(.*?)<\/div>/.exec(markup);
  assert.ok(x);
  const labels = all(/<span class="([^"]*)">([^<]*)<\/span>/g, x[1]);
  assert.deepEqual(labels.map((l) => l[2]), DATA.map((d) => d.label));
  assert.deepEqual(
    labels.map((l, i) => (l[1].includes('--highlight') ? i : -1)).filter((i) => i >= 0),
    [13],
  );
});

test('LineChart: five whole-number ticks from 0 to at least the largest value', () => {
  const ticksOf = (values) =>
    all(/<span class="anser-line-chart__tick" style="top:[^"]*">(\d+)<\/span>/g, html(h(LineChart, {
      data: values.map((v, i) => ({ label: String(i), value: v, tip: `${v}` })),
      summary: 's',
    }))).map((m) => Number(m[1]));
  assert.deepEqual(ticksOf(COUNTS), [0, 2, 4, 6, 8]);
  assert.deepEqual(ticksOf([0, 0, 0]), [0, 1, 2, 3, 4]);
  assert.deepEqual(ticksOf([9]), [0, 3, 6, 9, 12]);
  assert.deepEqual(ticksOf([1, 2]), [0, 1, 2, 3, 4]);
  assert.deepEqual(ticksOf([37]), [0, 10, 20, 30, 40]);
  // A rule per tick across the plot.
  assert.equal(all(/class="anser-line-chart__rule"/g, html(h(LineChart, { data: DATA, summary: 's' }))).length, 5);
});

test('LineChart: a smoothed line and its fill through every point; nothing drawn with no points', () => {
  const markup = html(h(LineChart, { data: DATA.slice(0, 3), summary: 's' }));
  // Ticks 0..8 (largest 6 → step 2); y = 172 - v/8 * 142.
  assert.match(markup, /<path class="anser-line-chart__line" d="M50 101 C100 101 100 65.5 150 65.5 C200 65.5 200 83.25 250 83.25" vector-effect="non-scaling-stroke"><\/path>/);
  assert.match(markup, /<path class="anser-line-chart__area" d="M50 101 C[^"]* L250 172 L50 172 Z"><\/path>/);
  const empty = html(h(LineChart, { data: [], summary: 'No calls yet.' }));
  assert.doesNotMatch(empty, /<path/);
  assert.match(empty, /role="img" aria-label="No calls yet."/);
  // A negative or broken value is drawn at zero, never off the plot.
  const odd = html(h(LineChart, { data: [{ label: 'a', value: -2, tip: 'x' }, { label: 'b', value: Number.NaN, tip: 'y' }], summary: 's' }));
  assert.equal(all(/top:172px/g, odd).length, 4); // the 0 tick's label, its rule and both points
});

test('LineChart: className, height and native props pass through; the y column fits the top tick', () => {
  const markup = html(h(LineChart, { data: DATA, summary: 's', height: 140, className: 'home-chart', id: 'calls' }));
  assert.match(markup, /^<div class="anser-line-chart home-chart" style="grid-template-columns:1ch minmax\(0, 1fr\)" id="calls">/);
  assert.match(markup, /viewBox="0 0 1400 140"/);
  const wide = html(h(LineChart, { data: [{ label: 'M', value: 120, tip: '120 calls' }], summary: 's' }));
  assert.match(wide, /grid-template-columns:3ch minmax\(0, 1fr\)/);
});

test('LineChart CSS: tokens only, the tip shown on hover and on focus, every theme', () => {
  const css = readFileSync(new URL('../src/components/LineChart/line-chart.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/);
  assert.doesNotMatch(css, /--anser-(ink|blue|paper|cloud|slate|mist|amber)\b/);
  assert.doesNotMatch(css, /\[data-theme/);
  assert.match(sheetText, /\.anser-line-chart__tip \{[^}]*display: none/);
  assert.match(sheetText, /\.anser-line-chart__point:hover \.anser-line-chart__tip,\s*\.anser-line-chart__point:focus-visible \.anser-line-chart__tip \{\s*display: inline-flex;/);
  assert.match(sheetText, /\.anser-line-chart__point:focus-visible \{\s*box-shadow: var\(--a-focus\);/);

  const contexts = {
    light: [{ rootTheme: 'light', providerTheme: 'light' }, false],
    dark: [{ rootTheme: 'dark', providerTheme: 'dark' }, true],
    'OS dark': [{ osDark: true }, true],
  };
  for (const [name, [ctx, dark]] of Object.entries(contexts)) {
    const v = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-line-chart__line', 'stroke', v), '#1AA7FE', name);
    assert.equal(ruleValue(sheet, '.anser-line-chart__area', 'fill', v), '#1AA7FE', name);
    assert.equal(ruleValue(sheet, '.anser-line-chart__point--highlight .anser-line-chart__dot circle', 'fill', v), '#1AA7FE', name);
    assert.equal(ruleValue(sheet, '.anser-line-chart__label--highlight', 'color', v), dark ? '#F4F6FC' : '#0A0A2E', name);
    assert.equal(ruleValue(sheet, '.anser-line-chart__label', 'color', v), dark ? '#A7AEC9' : '#4A4C68', name);
    assert.equal(ruleValue(sheet, '.anser-line-chart__rule', 'background', v), dark ? '#2A2C4E' : '#E4E8F0', name);
    assert.equal(ruleValue(sheet, '.anser-line-chart__label', 'font-size', v), '0.8125rem', name);
  }
});
