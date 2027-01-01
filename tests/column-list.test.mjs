// BO-964: rows of plain values in columns, as the Billing board draws its
// invoices, so the app stops drawing its own.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Badge, ColumnList } from '../dist/index.js';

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
const PHONE = '(max-width: 719.98px)';
const mediaRule = (selector, property) => {
  const rule = sheet.find((r) => r.media?.includes(PHONE) && r.selectors.includes(selector));
  assert.ok(rule, `${selector} under ${PHONE}`);
  return rule.decls.find(([p]) => p === property)?.[1];
};

const INVOICES = [
  { width: '90px', tone: 'secondary' },
  { width: '1fr' },
  { width: 'auto', tone: 'strong', figures: true },
  { width: 'auto' },
];

test('ColumnList: a list of rows, each its cells in column order, the tracks on the list', () => {
  assert.equal(
    html(
      h(ColumnList, {
        'aria-label': 'Invoices',
        columns: INVOICES,
        rows: [{ key: 'in_1', cells: ['12 Nov 2026', 'Invoice ANSER-0100', '£49.00', h('a', { href: '/pdf', 'aria-label': 'Invoice ANSER-0100, PDF' }, 'PDF')] }],
      }),
    ),
    '<ul class="anser-column-list" style="--anser-column-list-columns:90px 1fr auto auto" aria-label="Invoices">' +
      '<li class="anser-column-list__row">' +
      '<span class="anser-column-list__cell anser-column-list__cell--secondary">12 Nov 2026</span>' +
      '<span class="anser-column-list__cell anser-column-list__cell--fill">Invoice ANSER-0100</span>' +
      '<span class="anser-column-list__cell anser-column-list__cell--strong anser-column-list__cell--figures">£49.00</span>' +
      '<span class="anser-column-list__cell"><a href="/pdf" aria-label="Invoice ANSER-0100, PDF">PDF</a></span>' +
      '</li></ul>',
  );
});

test('ColumnList: a width left out is 1fr and fills; a missing cell is an empty one', () => {
  const markup = html(h(ColumnList, { columns: [{}, { width: '2fr' }, { width: '120px' }], rows: [{ key: 'a', cells: ['One'] }] }));
  assert.match(markup, /--anser-column-list-columns:1fr 2fr 120px/);
  assert.match(
    markup,
    /<li class="anser-column-list__row"><span class="anser-column-list__cell anser-column-list__cell--fill">One<\/span><span class="anser-column-list__cell anser-column-list__cell--fill"><\/span><span class="anser-column-list__cell"><\/span><\/li>/,
  );
  // Only a track sized in fr fills: auto and px do not.
  assert.ok(!html(h(ColumnList, { columns: [{ width: 'auto' }, { width: '90px' }], rows: [{ key: 'a', cells: ['x', 'y'] }] })).includes('--fill'));
});

test('ColumnList: a cell holds a badge of its own; a row takes its own attributes', () => {
  const markup = html(
    h(ColumnList, {
      columns: INVOICES,
      rows: [{ key: 'in_2', id: 'in-2', className: 'extra', 'data-status': 'open', cells: ['12 Oct 2026', h('span', null, 'Invoice ANSER-0099 ', h(Badge, { tone: 'needs-you' }, 'Due')), '£141.50', null] }],
    }),
  );
  assert.match(markup, /<li class="anser-column-list__row extra" id="in-2" data-status="open">/);
  assert.match(markup, /Invoice ANSER-0099 <span class="anser-badge[^"]*">Due<\/span>/);
  assert.ok(!markup.includes('key='));
  // A list with no rows is an empty list.
  assert.equal(html(h(ColumnList, { columns: INVOICES, rows: [] })), '<ul class="anser-column-list" style="--anser-column-list-columns:90px 1fr auto auto"></ul>');
});

test("ColumnList: the board's measures, 48px rows 16px apart, 14.5px, a line under each, a link a 44px target", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-column-list', 'list-style', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-column-list', 'padding', v), '0');
  assert.equal(ruleValue(sheet, '.anser-column-list', 'display', v), 'grid');
  assert.equal(ruleValue(sheet, '.anser-column-list', 'grid-template-columns', v), 'var(--anser-column-list-columns, minmax(0, 1fr))');
  assert.equal(ruleValue(sheet, '.anser-column-list', 'column-gap', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-column-list', 'row-gap', v), '0');
  assert.equal(ruleValue(sheet, '.anser-column-list__row', 'display', v), 'grid');
  assert.equal(ruleValue(sheet, '.anser-column-list__row', 'grid-column', v), '1 / -1');
  assert.equal(ruleValue(sheet, '.anser-column-list__row', 'grid-template-columns', v), 'subgrid');
  assert.equal(ruleValue(sheet, '.anser-column-list__row', 'gap', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-column-list__row', 'align-items', v), 'center');
  assert.equal(ruleValue(sheet, '.anser-column-list__row', 'min-height', v), '48px');
  assert.equal(ruleValue(sheet, '.anser-column-list__row', 'font-size', v), '0.90625rem');
  assert.equal(ruleValue(sheet, '.anser-column-list__cell', 'min-width', v), '0');
  assert.equal(ruleValue(sheet, '.anser-column-list__cell--strong', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-column-list__cell--figures', 'font-variant-numeric', v), 'tabular-nums');
  assert.equal(ruleValue(sheet, '.anser-column-list__cell > a', 'min-height', v), '44px');
});

test('ColumnList: on a phone a row wraps, the fr cells take the room and a secondary cell drops under them at 13px', () => {
  // The first line stays in the tracks every row shares: no rule turns the
  // row back into a box of its own on a phone.
  assert.ok(!sheet.some((r) => r.media?.includes(PHONE) && r.selectors.includes('.anser-column-list__row') && r.decls.some(([p]) => p === 'display' || p === 'grid-template-columns')));
  assert.ok(!sheet.some((r) => r.media?.includes(PHONE) && r.selectors.includes('.anser-column-list') && r.decls.some(([p]) => p === 'display' || p === 'grid-template-columns')));
  assert.equal(mediaRule('.anser-column-list', 'column-gap'), '12px');
  assert.equal(mediaRule('.anser-column-list__row', 'gap'), '2px 12px');
  assert.equal(mediaRule('.anser-column-list__cell--secondary', 'order'), '1');
  assert.equal(mediaRule('.anser-column-list__cell--secondary', 'grid-column'), '1 / -1');
  assert.equal(mediaRule('.anser-column-list__cell--secondary', 'font-size'), 'var(--anser-size-fine)');
  // The secondary column's track is taken by the cell after it, or before it when it is last.
  assert.equal(mediaRule('.anser-column-list__cell--secondary + .anser-column-list__cell:not(.anser-column-list__cell--secondary)', 'grid-column'), 'span 2');
  assert.equal(mediaRule('.anser-column-list__cell:not(.anser-column-list__cell--secondary):has(+ .anser-column-list__cell--secondary:last-child)', 'grid-column'), 'span 2');
});

test('ColumnList: every row shares the list\'s tracks, so an empty cell keeps its column (BO-979)', () => {
  // An invoice with no PDF: its last cell is drawn, empty, in the same
  // column as every other row's link, and the amount stays on one edge.
  const markup = html(
    h(ColumnList, {
      columns: INVOICES,
      rows: [
        { key: 'a', cells: ['12 Nov 2026', 'Invoice ANSER-0100', '£49.00', h('a', { href: '/pdf' }, 'PDF')] },
        { key: 'b', cells: ['12 Oct 2026', 'Invoice ANSER-0099', '£12,480.00', null] },
      ],
    }),
  );
  const rows = markup.split('<li class="anser-column-list__row">').slice(1);
  assert.equal(rows.length, 2);
  for (const row of rows) assert.equal((row.match(/<span class="anser-column-list__cell/g) ?? []).length, 4);
  assert.match(rows[1], /<span class="anser-column-list__cell"><\/span><\/li>/);
  // The tracks are on the list alone; a row has no tracks of its own.
  assert.ok(!/<li[^>]*style=/.test(markup));
  assert.match(markup, /^<ul class="anser-column-list" style="--anser-column-list-columns:90px 1fr auto auto">/);
});

test('ColumnList: every colour a token, in every theme: the ink, the secondary cell and the line', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-column-list__row', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-column-list__cell--secondary', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-column-list__row', 'box-shadow', t), `inset 0 -1px 0 ${t.get('--a-border')}`, name);
  }
  const own = readFileSync(new URL('../src/components/ColumnList/column-list.css', import.meta.url), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(own), 'no hex in the list');
});
