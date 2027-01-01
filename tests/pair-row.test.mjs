// BO-961: a pair row, and its list, as the PhoneHours board draws the week
// and the closures and the Bookings board draws the job types, so the app
// stops drawing its own.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Badge, Button, PairList, PairRow } from '../dist/index.js';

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
/** The rules of the stylesheet that sit inside a media query naming this. */
const mediaRule = (media, selector, property) => {
  const rule = sheet.find((r) => r.media?.includes(media) && r.selectors.includes(selector));
  assert.ok(rule, `${selector} under ${media}`);
  return rule.decls.find(([p]) => p === property)?.[1];
};

test('PairRow: a label and a value, the value in its own part after the label', () => {
  assert.equal(
    html(h(PairRow, { label: 'Sunday', value: 'Closed' })),
    '<div class="anser-pair-row"><span class="anser-pair-row__label">Sunday</span><span class="anser-pair-row__value">Closed</span></div>',
  );
  assert.equal(
    html(h(PairRow, { label: 'No value' })),
    '<div class="anser-pair-row"><span class="anser-pair-row__label">No value</span></div>',
  );
});

test('PairRow: tabular figures on request, and the ink tone for the open day', () => {
  assert.equal(
    html(h(PairRow, { label: 'Monday', value: '8:00 to 18:00', valueTone: 'text', tabular: true })),
    '<div class="anser-pair-row"><span class="anser-pair-row__label">Monday</span><span class="anser-pair-row__value anser-pair-row__value--text anser-pair-row__value--tabular">8:00 to 18:00</span></div>',
  );
  assert.match(html(h(PairRow, { label: 'Boiler service', value: '1 hour', tabular: true })), /<span class="anser-pair-row__value anser-pair-row__value--tabular">1 hour<\/span>/);
  assert.ok(!html(h(PairRow, { label: 'Sunday', value: 'Closed' })).includes('--tabular'));
});

test('PairRow: an end part after the value, and the row marked as having one', () => {
  const markup = html(
    h(PairRow, {
      label: 'Boiler service',
      value: '1 hour',
      end: h(Button, { type: 'submit', variant: 'ghost', size: 'sm', 'aria-label': 'Remove Boiler service' }, 'Remove'),
    }),
  );
  assert.match(
    markup,
    /^<div class="anser-pair-row anser-pair-row--end"><span class="anser-pair-row__label">Boiler service<\/span><span class="anser-pair-row__value">1 hour<\/span><div class="anser-pair-row__end"><button [^>]*aria-label="Remove Boiler service"[^>]*>Remove<\/button><\/div><\/div>$/,
  );
  assert.ok(!html(h(PairRow, { label: 'A', value: 'B' })).includes('anser-pair-row--end'));
});

test('PairRow: each size, 40px by default and 44px on request', () => {
  assert.match(html(h(PairRow, { label: 'A' })), /^<div class="anser-pair-row">/);
  assert.match(html(h(PairRow, { label: 'A', size: 40 })), /^<div class="anser-pair-row">/);
  assert.match(html(h(PairRow, { label: 'A', size: 44 })), /^<div class="anser-pair-row anser-pair-row--44">/);
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-pair-row', 'min-height', v), '40px');
  assert.equal(ruleValue(sheet, '.anser-pair-row--44', 'min-height', v), '44px');
});

test('PairRow: as a form, with its method, action and hidden fields, the fields first', () => {
  const markup = html(
    h(
      PairRow,
      {
        as: 'form',
        method: 'post',
        action: '/app/phone/closures',
        label: 'Fri 25 Dec',
        value: 'Closed all day',
        end: h(Button, { type: 'submit', variant: 'ghost', size: 'sm' }, 'Remove'),
      },
      h('input', { type: 'hidden', name: 'action', value: 'remove' }),
      h('input', { type: 'hidden', name: 'from', value: '2026-12-25' }),
      h('input', { type: 'hidden', name: 'to', value: '2026-12-25' }),
    ),
  );
  assert.match(
    markup,
    /^<form class="anser-pair-row anser-pair-row--end" method="post" action="\/app\/phone\/closures"><input type="hidden" name="action" value="remove"\/><input type="hidden" name="from" value="2026-12-25"\/><input type="hidden" name="to" value="2026-12-25"\/><span class="anser-pair-row__label">Fri 25 Dec<\/span><span class="anser-pair-row__value">Closed all day<\/span><div class="anser-pair-row__end"><button [^>]*type="submit"[^>]*>Remove<\/button><\/div><\/form>$/,
  );
  // `as` itself is never an attribute on the element.
  assert.ok(!markup.includes(' as='));
  // A div row carries hidden fields the same way, for the form round it.
  assert.equal(
    html(h(PairRow, { label: 'Monday', value: 'Closed' }, h('input', { type: 'hidden', name: 'day-1-state', value: 'closed' }))),
    '<div class="anser-pair-row"><input type="hidden" name="day-1-state" value="closed"/><span class="anser-pair-row__label">Monday</span><span class="anser-pair-row__value">Closed</span></div>',
  );
});

test('PairRow: an id, a class and any other attribute reach the row', () => {
  assert.equal(
    html(h(PairRow, { id: 'monday', 'data-day': '1', 'aria-label': 'Monday', className: 'extra', label: 'Monday' })),
    '<div class="anser-pair-row extra" id="monday" data-day="1" aria-label="Monday"><span class="anser-pair-row__label">Monday</span></div>',
  );
  assert.match(html(h(PairRow, { as: 'form', id: 'f', 'data-row': 'x', label: 'A' })), /^<form class="anser-pair-row" id="f" data-row="x">/);
});

test('PairRow: a note on a line of its own under the row, across it, only when given', () => {
  const markup = html(h(PairRow, { size: 44, label: 'Bathroom survey', value: '1 hour 30 minutes', note: h(Badge, { tone: 'quiet' }, 'Not offered on calls yet') }));
  assert.match(
    markup,
    /<span class="anser-pair-row__value">1 hour 30 minutes<\/span><div class="anser-pair-row__note"><span class="anser-badge[^"]*">Not offered on calls yet<\/span><\/div><\/div>$/,
  );
  assert.ok(!html(h(PairRow, { label: 'A' })).includes('anser-pair-row__note'));
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-pair-row__note', 'grid-column', v), '1 / -1');
});

test("PairRow: the boards' measures, the value wrapping before the label and the end never shrinking", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-pair-row', 'display', v), 'grid');
  // The label's column is as wide as its words up to 60% of the row, so a long
  // label wraps before a short value is broken in two; the value takes what is left.
  assert.equal(ruleValue(sheet, '.anser-pair-row', 'grid-template-columns', v), 'fit-content(60%) 1fr');
  assert.equal(ruleValue(sheet, '.anser-pair-row--end', 'grid-template-columns', v), 'fit-content(60%) 1fr auto');
  assert.equal(ruleValue(sheet, '.anser-pair-row', 'align-items', v), 'center');
  assert.equal(ruleValue(sheet, '.anser-pair-row', 'column-gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-pair-row', 'font-size', v), '0.90625rem');
  assert.equal(ruleValue(sheet, '.anser-pair-row__label', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-pair-row__value', 'text-align', v), 'right');
  assert.equal(ruleValue(sheet, '.anser-pair-row__value--tabular', 'font-variant-numeric', v), 'tabular-nums');
  assert.equal(ruleValue(sheet, '.anser-pair-list', 'list-style', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-pair-list', 'padding', v), '0');
});

test('PairRow: on a phone a row with an end puts the label and the end on one line and the value under them', () => {
  const phone = '(max-width: 719.98px)';
  assert.equal(mediaRule(phone, '.anser-pair-row--end', 'grid-template-columns'), 'minmax(0, 1fr) auto');
  assert.equal(mediaRule(phone, '.anser-pair-row--end > .anser-pair-row__value', 'grid-row'), '2');
  assert.equal(mediaRule(phone, '.anser-pair-row--end > .anser-pair-row__value', 'grid-column'), '1 / -1');
  assert.equal(mediaRule(phone, '.anser-pair-row--end > .anser-pair-row__value', 'text-align'), 'left');
  // A row with no end keeps its one line: nothing under the phone query names it.
  assert.ok(!sheet.some((r) => r.media?.includes(phone) && r.selectors.some((s) => s === '.anser-pair-row' || s.startsWith('.anser-pair-row >'))));
});

test('PairList: one row an item, a line between rows and none under the last, attributes on the list', () => {
  assert.equal(
    html(h(PairList, { 'aria-label': 'Business hours' }, h(PairRow, { key: 'mon', label: 'Monday' }), h(PairRow, { key: 'sun', label: 'Sunday' }))),
    '<ul class="anser-pair-list" aria-label="Business hours"><li class="anser-pair-list__item"><div class="anser-pair-row"><span class="anser-pair-row__label">Monday</span></div></li><li class="anser-pair-list__item"><div class="anser-pair-row"><span class="anser-pair-row__label">Sunday</span></div></li></ul>',
  );
  // The line is drawn above every item but the first, so the last has none under it.
  const v = themeVars(sheet, {});
  const declares = (selector, property) => sheet.some((r) => r.selectors.includes(selector) && r.decls.some(([p]) => p === property));
  assert.ok(!declares('.anser-pair-list__item', 'box-shadow'), 'no line on every item');
  assert.ok(!declares('.anser-pair-row', 'box-shadow'), 'no line on the row itself');
  assert.equal(ruleValue(sheet, '.anser-pair-list__item + .anser-pair-list__item', 'box-shadow', v), `inset 0 1px 0 ${v.get('--a-border')}`);
});

test('PairRow: every colour a token, in every theme: the ink, the secondary value and the line', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-pair-row', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-pair-row__label', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-pair-row__value', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-pair-row__value--text', 'color', t), t.get('--a-text'), name);
    assert.equal(
      ruleValue(sheet, '.anser-pair-list__item + .anser-pair-list__item', 'box-shadow', t),
      `inset 0 1px 0 ${t.get('--a-border')}`,
      name,
    );
  }
  const own = readFileSync(new URL('../src/components/PairRow/pair-row.css', import.meta.url), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(own), 'no hex in the row');
});
