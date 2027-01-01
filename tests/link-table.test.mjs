// BO-950: rows of links in columns, as the Callers board draws the client list.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { LinkTable } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));
const PHONE = '@media (max-width: 719.98px)';
const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'light provider under an OS-dark root': { osDark: true, providerTheme: 'light' },
  'OS dark, nothing stamped': { osDark: true },
  'nothing stamped, OS light': {},
};

const COLUMNS = [
  { label: 'Name', width: '2fr', tone: 'title' },
  { label: 'Number', width: '1.4fr', figures: true },
  { label: 'Last call', width: '1fr', tone: 'secondary' },
  { label: 'Calls', width: '0.7fr', figures: true },
  { label: 'Bookings', width: '0.8fr', figures: true },
];
const ROWS = [
  { key: 'c1', href: '/app/callers?caller=c1', 'aria-current': 'true', 'data-caller-row': 'c1', cells: ['Rachel Doyle', '07700 900461', 'Today', '3', '2'] },
  { key: 'c2', href: '/app/callers?caller=c2', 'data-caller-row': 'c2', cells: ['Mark Evans', '07700 900112', 'Today', '1', '0'] },
  { key: 'c3', href: '/app/callers?q=Price&caller=c3', 'data-caller-row': 'c3', cells: ['Janet Price', '07700 900825', 'Mon', '4', '3'] },
];

/** A declaration as written, var() unresolved, for a rule in or out of a media query. */
const declared = (selector, property, media = null) => {
  let value;
  for (const r of sheet) {
    if ((r.media ?? null) !== media || !r.selectors.includes(selector)) continue;
    for (const [p, v] of r.decls) if (p === property) value = v;
  }
  return value;
};

test('LinkTable: a head row of the five labels, then three rows, each one link with no link inside it', () => {
  const markup = html(h(LinkTable, { columns: COLUMNS, rows: ROWS }));
  assert.match(
    markup,
    /^<div class="anser-link-table" style="--anser-link-table-columns:2fr 1.4fr 1fr 0.7fr 0.8fr"><div class="anser-link-table__head" aria-hidden="true"><span>Name<\/span><span>Number<\/span><span>Last call<\/span><span>Calls<\/span><span>Bookings<\/span><\/div><ul class="anser-link-table__rows">/,
  );
  assert.equal((markup.match(/<a[\s>]/g) ?? []).length, 3);
  assert.equal((markup.match(/<li class="anser-link-table__item">/g) ?? []).length, 3);
  for (const row of markup.split('<li class="anser-link-table__item">').slice(1)) {
    const inner = row.slice(row.indexOf('>') + 1, row.lastIndexOf('</a>'));
    assert.doesNotMatch(inner, /<a[\s>]/, 'no anchor nested in a row');
  }
});

test('LinkTable: a row is its link, its attributes, and its cells in column order, each non-title value labelled', () => {
  const markup = html(h(LinkTable, { columns: COLUMNS, rows: ROWS }));
  assert.ok(
    markup.includes(
      '<li class="anser-link-table__item"><a class="anser-link-table__row" href="/app/callers?caller=c1" aria-current="true" data-caller-row="c1">' +
        '<span class="anser-link-table__cell anser-link-table__cell--title">Rachel Doyle</span>' +
        '<span class="anser-link-table__cell anser-link-table__cell--figures"><span class="anser-link-table__label">Number</span> <span class="anser-link-table__value">07700 900461</span></span>' +
        '<span class="anser-link-table__cell anser-link-table__cell--secondary"><span class="anser-link-table__label">Last call</span> <span class="anser-link-table__value">Today</span></span>' +
        '<span class="anser-link-table__cell anser-link-table__cell--figures"><span class="anser-link-table__label">Calls</span> <span class="anser-link-table__value">3</span></span>' +
        '<span class="anser-link-table__cell anser-link-table__cell--figures"><span class="anser-link-table__label">Bookings</span> <span class="anser-link-table__value">2</span></span>' +
        '</a></li>',
    ),
  );
  assert.ok(markup.includes('<a class="anser-link-table__row" href="/app/callers?caller=c2" data-caller-row="c2">'));
  assert.ok(markup.includes('href="/app/callers?q=Price&amp;caller=c3"'));
});

test('LinkTable: the columns come from props, a missing width is 1fr, and a class and a style go on the table', () => {
  const markup = html(
    h(LinkTable, {
      className: 'callers-table',
      style: { marginTop: 8 },
      columns: [{ label: 'Name', tone: 'title' }, { label: 'Calls', width: '80px', figures: true }],
      rows: [{ key: 'x', href: '/x', cells: ['Tom Hughes', '1'] }],
    }),
  );
  assert.match(markup, /^<div class="anser-link-table callers-table" style="margin-top:8px;--anser-link-table-columns:1fr 80px">/);
  assert.ok(markup.includes('<span class="anser-link-table__cell">') === false);
  assert.ok(markup.includes('<span class="anser-link-table__cell anser-link-table__cell--figures"><span class="anser-link-table__label">Calls</span> <span class="anser-link-table__value">1</span></span>'));
  const plain = html(h(LinkTable, { columns: [{ label: 'Note' }], rows: [{ key: 'y', href: '/y', cells: ['Side gate'] }] }));
  assert.ok(plain.includes('<span class="anser-link-table__cell"><span class="anser-link-table__label">Note</span> <span class="anser-link-table__value">Side gate</span></span>'));
});

test("LinkTable: the Callers board's measures, the head row's and the rows', on the columns handed in", () => {
  const v = themeVars(sheet, {});
  for (const part of ['.anser-link-table__head', '.anser-link-table__row']) {
    assert.equal(declared(part, 'display'), 'grid', part);
    assert.equal(declared(part, 'grid-template-columns'), 'var(--anser-link-table-columns, minmax(0, 1fr))', part);
    assert.equal(declared(part, 'gap'), '16px', part);
  }
  assert.equal(ruleValue(sheet, '.anser-link-table__head', 'padding', v), '14px 20px');
  assert.equal(ruleValue(sheet, '.anser-link-table__head', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-link-table__head', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-link-table__row', 'min-height', v), '56px');
  assert.equal(ruleValue(sheet, '.anser-link-table__row', 'padding', v), '0 20px');
  assert.equal(ruleValue(sheet, '.anser-link-table__row', 'font-size', v), '0.90625rem');
  assert.equal(ruleValue(sheet, '.anser-link-table__row', 'text-decoration', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-link-table__cell', 'white-space', v), 'nowrap');
  assert.equal(ruleValue(sheet, '.anser-link-table__cell', 'text-overflow', v), 'ellipsis');
  assert.equal(ruleValue(sheet, '.anser-link-table__cell', 'min-width', v), '0');
  assert.equal(ruleValue(sheet, '.anser-link-table__cell--title', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-link-table__cell--figures', 'font-variant-numeric', v), 'tabular-nums');
  assert.equal(ruleValue(sheet, '.anser-link-table__rows', 'list-style', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-link-table__label', 'position', v), 'absolute');
  assert.equal(ruleValue(sheet, '.anser-link-table__label', 'clip-path', v), 'inset(50%)');
});

test('LinkTable: under 720px no head row, each row stacked: the title its own line, each other value labelled beside it', () => {
  assert.equal(declared('.anser-link-table__head', 'display', PHONE), 'none');
  assert.equal(declared('.anser-link-table__row', 'display', PHONE), 'flex');
  assert.equal(declared('.anser-link-table__row', 'flex-wrap', PHONE), 'wrap');
  assert.equal(declared('.anser-link-table__row', 'padding', PHONE), '10px 16px');
  assert.equal(declared('.anser-link-table__cell--title', 'flex', PHONE), '1 0 100%');
  assert.equal(declared('.anser-link-table__cell', 'max-width', PHONE), '100%');
  assert.equal(declared('.anser-link-table__label', 'position', PHONE), 'static');
  assert.equal(declared('.anser-link-table__label', 'clip-path', PHONE), 'none');
  assert.equal(declared('.anser-link-table__label', 'color', PHONE), 'var(--a-text-secondary)');
});

test('LinkTable: every colour a token, in every theme: the ink, the secondary text, the sunken head, the lines and the chosen row', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-link-table__row', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-link-table__row', 'box-shadow', t), `inset 0 -1px 0 ${t.get('--a-border')}`, name);
    assert.equal(ruleValue(sheet, '.anser-link-table__head', 'background', t), t.get('--a-surface-sunken'), name);
    assert.equal(ruleValue(sheet, '.anser-link-table__head', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-link-table__head', 'box-shadow', t), `inset 0 -1px 0 ${t.get('--a-border')}`, name);
    assert.equal(ruleValue(sheet, '.anser-link-table__cell--secondary', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-link-table__row[aria-current="true"]', 'background', t), t.get('--a-accent-wash'), name);
    assert.equal(ruleValue(sheet, '.anser-link-table__row[aria-current="true"]', 'box-shadow', t), `inset 0 0 0 2px ${t.get('--a-chosen-line')}`, name);
  }
});

test('LinkTable: its stylesheet carries no hex colour', () => {
  const own = readFileSync(new URL('../src/components/LinkTable/link-table.css', import.meta.url), 'utf8');
  assert.doesNotMatch(own, /#[0-9a-fA-F]{3,8}\b/);
});
