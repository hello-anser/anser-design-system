// BO-962: a fact list, as the Knowledge board draws a business's details,
// so the app stops drawing its own.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Badge, Fact, FactList } from '../dist/index.js';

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

test('Fact: a label and a value, a dt and its dd held in a div', () => {
  assert.equal(
    html(h(Fact, { label: 'Service area' }, 'Leeds, Bradford')),
    '<div class="anser-fact"><dt class="anser-fact__label">Service area</dt><dd class="anser-fact__value">Leeds, Bradford</dd></div>',
  );
});

test('Fact: a tag, after the value in the markup, only when given', () => {
  assert.equal(
    html(h(Fact, { label: 'Gas emergency', tag: h(Badge, { tone: 'quiet' }, 'Fixed') }, 'Great Britain')),
    '<div class="anser-fact"><dt class="anser-fact__label">Gas emergency</dt><dd class="anser-fact__value">Great Britain</dd><dd class="anser-fact__tag"><span class="anser-badge anser-badge--quiet">Fixed</span></dd></div>',
  );
  assert.ok(!html(h(Fact, { label: 'A' }, 'B')).includes('anser-fact__tag'));
});

test('Fact: a tag given as words is the board\'s plain word; a node tag is drawn unchanged (BO-966)', () => {
  // Words: the word class, and no pill.
  const word = html(h(Fact, { label: 'Gas emergency', tag: 'Fixed' }, 'Great Britain'));
  assert.equal(
    word,
    '<div class="anser-fact"><dt class="anser-fact__label">Gas emergency</dt><dd class="anser-fact__value">Great Britain</dd><dd class="anser-fact__tag anser-fact__tag--word">Fixed</dd></div>',
  );
  assert.ok(!word.includes('anser-badge'));
  assert.ok(html(h(Fact, { label: 'Jobs', tag: 3 }, 'Three')).includes('<dd class="anser-fact__tag anser-fact__tag--word">3</dd>'));
  // A node: the tag's cell holds it as given and takes no word class.
  const badge = h(Badge, { tone: 'needs-you' }, 'Needs you');
  const node = html(h(Fact, { label: 'Callout fee', tag: badge }, 'Ask us'));
  assert.ok(node.includes(`<dd class="anser-fact__tag">${html(badge)}</dd>`), node);
  assert.ok(!node.includes('anser-fact__tag--word'));
});

test('Fact: a source under the value, last, only when given', () => {
  assert.equal(
    html(h(Fact, { label: 'Opening hours', source: 'Not found on your website: check this' }, 'Monday to Friday')),
    '<div class="anser-fact"><dt class="anser-fact__label">Opening hours</dt><dd class="anser-fact__value">Monday to Friday</dd><dd class="anser-fact__source">Not found on your website: check this</dd></div>',
  );
  assert.ok(!html(h(Fact, { label: 'A' }, 'B')).includes('anser-fact__source'));
  // Label, value, tag, source: the order a screen reader reads them in.
  assert.match(
    html(h(Fact, { label: 'L', tag: 'T', source: 'S' }, 'V')),
    /^<div class="anser-fact"><dt class="anser-fact__label">L<\/dt><dd class="anser-fact__value">V<\/dd><dd class="anser-fact__tag anser-fact__tag--word">T<\/dd><dd class="anser-fact__source">S<\/dd><\/div>$/,
  );
});

test('Fact: a node for a value, kept whole', () => {
  const markup = html(
    h(Fact, { label: 'Services' }, h('span', { className: 'chips' }, h(Badge, { key: 'a' }, 'Boiler servicing'), h(Badge, { key: 'b' }, 'Leak repairs'))),
  );
  assert.match(
    markup,
    /^<div class="anser-fact"><dt class="anser-fact__label">Services<\/dt><dd class="anser-fact__value"><span class="chips"><span class="anser-badge[^"]*">Boiler servicing<\/span><span class="anser-badge[^"]*">Leak repairs<\/span><\/span><\/dd><\/div>$/,
  );
});

test('Fact: a class, an id and any other attribute reach the fact', () => {
  assert.equal(
    html(h(Fact, { id: 'area', className: 'extra', 'data-field': 'serviceArea', label: 'Service area' }, 'Leeds')),
    '<div class="anser-fact extra" id="area" data-field="serviceArea"><dt class="anser-fact__label">Service area</dt><dd class="anser-fact__value">Leeds</dd></div>',
  );
});

test('FactList: a dl of dt and dd pairs, attributes on the list', () => {
  const markup = html(
    h(
      FactList,
      { 'aria-label': 'Business details', className: 'extra' },
      h(Fact, { key: 'a', label: 'Service area' }, 'Leeds'),
      h(Fact, { key: 'b', label: 'Callout fee', source: 'Not found on your website: check this' }, '£60'),
    ),
  );
  assert.equal(
    markup,
    '<dl class="anser-fact-list extra" aria-label="Business details"><div class="anser-fact"><dt class="anser-fact__label">Service area</dt><dd class="anser-fact__value">Leeds</dd></div><div class="anser-fact"><dt class="anser-fact__label">Callout fee</dt><dd class="anser-fact__value">£60</dd><dd class="anser-fact__source">Not found on your website: check this</dd></div></dl>',
  );
  // Every child of the dl is a div holding one dt and then dds only.
  const facts = [...markup.matchAll(/<div class="anser-fact">(.*?)<\/div>/g)].map((m) => m[1]);
  assert.equal(facts.length, 2);
  for (const fact of facts) assert.match(fact, /^<dt[^>]*>[^<]*<\/dt>(<dd[^>]*>[^<]*<\/dd>)+$/);
});

test("FactList: the board's measures, 13px/600 label, 14.5px value, 13px source, 4px apart, 12px under, the tag on the label's line", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-fact-list', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-fact-list', 'flex-direction', v), 'column');
  assert.equal(ruleValue(sheet, '.anser-fact-list', 'gap', v), '14px');
  assert.equal(ruleValue(sheet, '.anser-fact-list', 'margin', v), '0');
  assert.equal(ruleValue(sheet, '.anser-fact', 'display', v), 'grid');
  assert.equal(ruleValue(sheet, '.anser-fact', 'row-gap', v), '4px');
  assert.equal(ruleValue(sheet, '.anser-fact', 'column-gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-fact', 'padding-bottom', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-fact__label', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-fact__label', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-fact__value', 'font-size', v), '0.90625rem');
  assert.equal(ruleValue(sheet, '.anser-fact__source', 'font-size', v), '0.8125rem');
  // The tag sits on the label's line at its end; the value and the source each take a line across.
  assert.equal(ruleValue(sheet, '.anser-fact__label', 'grid-row', v), '1');
  assert.equal(ruleValue(sheet, '.anser-fact__tag', 'grid-row', v), '1');
  assert.equal(ruleValue(sheet, '.anser-fact__tag', 'grid-column', v), '2');
  assert.equal(ruleValue(sheet, '.anser-fact__tag', 'justify-self', v), 'end');
  // BO-978: the tag cell is a flex box, so a Badge sets its height with no line of the page's text around it.
  assert.equal(ruleValue(sheet, '.anser-fact__tag', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-fact__tag', 'align-items', v), 'center');
  assert.equal(ruleValue(sheet, '.anser-fact__value', 'grid-row', v), '2');
  assert.equal(ruleValue(sheet, '.anser-fact__value', 'grid-column', v), '1 / -1');
  assert.equal(ruleValue(sheet, '.anser-fact__source', 'grid-row', v), '3');
  assert.equal(ruleValue(sheet, '.anser-fact__source', 'grid-column', v), '1 / -1');
  // A dd's own indent and margins are gone.
  for (const part of ['label', 'tag', 'value', 'source']) assert.equal(ruleValue(sheet, `.anser-fact__${part}`, 'margin', v), '0', part);
});

test("FactList: a word tag reads 13px at 600 in the secondary colour, in every theme; the tag's own cell sets no type (BO-966)", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-fact__tag--word', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-fact__tag--word', 'font-weight', v), '600');
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-fact__tag--word', 'color', t), t.get('--a-text-secondary'), name);
  }
  // The word style lives on the modifier only, so a Badge passed in is drawn as the Badge draws itself.
  for (const prop of ['font-size', 'font-weight', 'color', 'line-height']) {
    assert.throws(() => ruleValue(sheet, '.anser-fact__tag', prop, v), /declares no/, prop);
  }
});

test('FactList: a line under every fact but the last', () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-fact', 'box-shadow', v), `inset 0 -1px 0 ${v.get('--a-border')}`);
  assert.equal(ruleValue(sheet, '.anser-fact:last-child', 'box-shadow', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-fact:last-child', 'padding-bottom', v), '0');
});

test('FactList: every colour a token, in every theme: the secondary label and source, the ink value, the line', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-fact__label', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-fact__value', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-fact__source', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-fact', 'box-shadow', t), `inset 0 -1px 0 ${t.get('--a-border')}`, name);
  }
  const own = readFileSync(new URL('../src/components/FactList/fact-list.css', import.meta.url), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(own), 'no hex in the list');
});
