// BO-937: a row that is one link, and its list, as the Main board draws
// Home's Latest calls and Needs you.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Badge, LinkList, LinkRow } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const anchors = (markup) => (markup.match(/<a[\s>]/g) ?? []).length;
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));
const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'light provider under an OS-dark root': { osDark: true, providerTheme: 'light' },
  'OS dark, nothing stamped': { osDark: true },
  'nothing stamped, OS light': {},
};

test('LinkRow: a title alone is one link holding its title', () => {
  assert.equal(
    html(h(LinkRow, { href: '/app/calls/c1', title: 'Priya Shah' })),
    '<a class="anser-link-row" href="/app/calls/c1"><span class="anser-link-row__body"><span class="anser-link-row__title">Priya Shah</span></span></a>',
  );
});

test('LinkRow: the note, the end and the meta, each in its place and only when given', () => {
  const full = html(
    h(LinkRow, {
      href: '/app/calls/c1',
      title: 'Sarah Mitchell',
      note: 'Boiler not firing',
      end: h(Badge, { tone: 'booked', dot: true }, 'Booked, Thu 9am'),
      meta: '09:12',
    }),
  );
  assert.match(
    full,
    /^<a class="anser-link-row" href="\/app\/calls\/c1"><span class="anser-link-row__body"><span class="anser-link-row__title">Sarah Mitchell<\/span><span class="anser-link-row__note">Boiler not firing<\/span><\/span><span class="anser-link-row__end"><span class="anser-badge[^"]*"[^>]*>.*Booked, Thu 9am<\/span><\/span><span class="anser-link-row__meta">09:12<\/span><\/a>$/,
  );
  assert.equal(anchors(full), 1);
  const noNote = html(h(LinkRow, { href: '/x', title: 'Mark Evans', meta: 'Mon' }));
  assert.ok(!noNote.includes('anser-link-row__note'));
  assert.ok(!noNote.includes('anser-link-row__end'));
  assert.ok(noNote.includes('<span class="anser-link-row__meta">Mon</span>'));
  const noMeta = html(h(LinkRow, { href: '/x', title: 'Mark Evans', end: 'Answered' }));
  assert.ok(!noMeta.includes('anser-link-row__meta'));
  assert.ok(noMeta.includes('<span class="anser-link-row__end">Answered</span>'));
});

test('LinkRow: raised, with an action word inside the one link and no second anchor', () => {
  const raised = html(
    h(LinkRow, {
      tone: 'raised',
      href: '/app/knowledge',
      title: '4 questions it could not answer',
      note: 'Answer once and it knows next time',
      action: 'Answer',
    }),
  );
  assert.equal(
    raised,
    '<a class="anser-link-row anser-link-row--raised" href="/app/knowledge"><span class="anser-link-row__body"><span class="anser-link-row__title">4 questions it could not answer</span><span class="anser-link-row__note">Answer once and it knows next time</span></span><span class="anser-link-row__action">Answer</span></a>',
  );
  assert.equal(anchors(raised), 1);
});

test('LinkRow: an extra attribute and a class go on the row', () => {
  assert.equal(
    html(h(LinkRow, { href: '/app/calls/c9', title: 'Tom Hughes', className: 'home-row', 'data-call': 'c9', 'aria-label': 'Tom Hughes, booked' })),
    '<a class="anser-link-row home-row" href="/app/calls/c9" data-call="c9" aria-label="Tom Hughes, booked"><span class="anser-link-row__body"><span class="anser-link-row__title">Tom Hughes</span></span></a>',
  );
});

test('LinkList: a list, one row an item, plain or raised, attributes on the list', () => {
  const plain = html(
    h(LinkList, { 'aria-label': 'Latest calls' }, h(LinkRow, { key: 'a', href: '/a', title: 'A' }), null, h(LinkRow, { key: 'b', href: '/b', title: 'B' })),
  );
  assert.match(plain, /^<ul class="anser-link-list" aria-label="Latest calls"><li class="anser-link-list__item"><a class="anser-link-row" href="\/a">/);
  assert.equal((plain.match(/<li /g) ?? []).length, 2);
  assert.equal(anchors(plain), 2);
  const raised = html(h(LinkList, { tone: 'raised' }, h(LinkRow, { tone: 'raised', href: '/a', title: 'A', action: 'Set' })));
  assert.match(raised, /^<ul class="anser-link-list anser-link-list--raised"><li class="anser-link-list__item"><a class="anser-link-row anser-link-row--raised" href="\/a">/);
});

test("LinkRow: the Main board's call row measures, the note cut to one line, the meta 64px wide, right-aligned in tabular figures", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-link-row', 'display', v), 'grid');
  assert.equal(ruleValue(sheet, '.anser-link-row', 'grid-template-columns', v), 'minmax(0, 1fr)');
  assert.equal(ruleValue(sheet, '.anser-link-row', 'gap', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-link-row', 'min-height', v), '56px');
  assert.equal(ruleValue(sheet, '.anser-link-row', 'padding', v), '8px 12px');
  assert.equal(ruleValue(sheet, '.anser-link-row', 'border-radius', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-link-row', 'text-decoration', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-link-row__body', 'gap', v), '2px');
  assert.equal(ruleValue(sheet, '.anser-link-row__body', 'min-width', v), '0');
  assert.equal(ruleValue(sheet, '.anser-link-row__title', 'font-size', v), '0.9375rem');
  assert.equal(ruleValue(sheet, '.anser-link-row__title', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-link-row__note', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-link-row__note', 'white-space', v), 'nowrap');
  assert.equal(ruleValue(sheet, '.anser-link-row__note', 'text-overflow', v), 'ellipsis');
  assert.equal(ruleValue(sheet, '.anser-link-row__note', 'overflow', v), 'hidden');
  assert.equal(ruleValue(sheet, '.anser-link-row--raised .anser-link-row__note', 'white-space', v), 'normal');
  assert.equal(ruleValue(sheet, '.anser-link-row__meta', 'width', v), '64px');
  assert.equal(ruleValue(sheet, '.anser-link-row__meta', 'text-align', v), 'right');
  assert.equal(ruleValue(sheet, '.anser-link-row__meta', 'font-variant-numeric', v), 'tabular-nums');
  assert.equal(ruleValue(sheet, '.anser-link-row__meta', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-link-row__action', 'text-decoration', v), 'underline');
  assert.equal(ruleValue(sheet, '.anser-link-row--raised', 'padding', v), '12px 16px');
  assert.equal(ruleValue(sheet, '.anser-link-row--raised', 'gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-link-list', 'gap', v), '4px');
  assert.equal(ruleValue(sheet, '.anser-link-list--raised', 'gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-link-list', 'list-style', v), 'none');
});

test('LinkRow: every colour a token, in every theme: the ink, the secondary text, the link, the surface and its line', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-link-row', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-link-row__note', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-link-row__meta', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-link-row__action', 'color', t), t.get('--a-text-link'), name);
    assert.equal(ruleValue(sheet, '.anser-link-row--raised', 'background', t), t.get('--a-surface'), name);
    assert.equal(ruleValue(sheet, '.anser-link-row--raised', 'box-shadow', t), `inset 0 0 0 1px ${t.get('--a-border')}`, name);
    assert.notEqual(t.get('--a-surface'), t.get('--a-surface-raised'), `${name}: a raised row stands off a grey card`);
  }
});

test('LinkRow: its stylesheet carries no hex colour', () => {
  const own = readFileSync(new URL('../src/components/LinkRow/link-row.css', import.meta.url), 'utf8');
  assert.doesNotMatch(own, /#[0-9a-fA-F]{3,8}\b/);
});

// BO-938: the stacked row, as the Calls board draws its list.

test("LinkRow stacked: the title with the meta at that line's end, the note under them, the end part under the note", () => {
  const row = html(
    h(LinkRow, {
      layout: 'stacked',
      href: '/app/calls?call=c1',
      'aria-current': 'true',
      'data-call-row': 'c1',
      title: 'Rachel Doyle',
      meta: '29 Aug, 09:15',
      note: 'No hot water, F1 on the boiler',
      end: [h(Badge, { key: 'b', tone: 'booked', dot: true }, 'Booked'), h('span', { key: 'd', className: 'note' }, ' 2:05')],
    }),
  );
  assert.match(
    row,
    /^<a class="anser-link-row anser-link-row--stacked" href="\/app\/calls\?call=c1" aria-current="true" data-call-row="c1"><span class="anser-link-row__top"><span class="anser-link-row__title">Rachel Doyle<\/span><span class="anser-link-row__meta">29 Aug, 09:15<\/span><\/span><span class="anser-link-row__note">No hot water, F1 on the boiler<\/span><span class="anser-link-row__end"><span class="anser-badge[^"]*">.*?Booked<\/span><span class="note"> 2:05<\/span><\/span><\/a>$/,
  );
  assert.equal(anchors(row), 1);
  const plain = html(h(LinkRow, { layout: 'stacked', href: '/x', title: 'Withheld' }));
  assert.equal(
    plain,
    '<a class="anser-link-row anser-link-row--stacked" href="/x"><span class="anser-link-row__top"><span class="anser-link-row__title">Withheld</span></span></a>',
  );
});

test("LinkRow: BO-937's inline row is drawn exactly as before, the default and when asked for", () => {
  const props = { href: '/app/calls/c1', title: 'Sarah Mitchell', note: 'Boiler not firing', end: 'Booked', meta: '09:12' };
  const before =
    '<a class="anser-link-row" href="/app/calls/c1"><span class="anser-link-row__body"><span class="anser-link-row__title">Sarah Mitchell</span><span class="anser-link-row__note">Boiler not firing</span></span><span class="anser-link-row__end">Booked</span><span class="anser-link-row__meta">09:12</span></a>';
  assert.equal(html(h(LinkRow, props)), before);
  assert.equal(html(h(LinkRow, { ...props, layout: 'inline' })), before);
});

test("LinkRow stacked: the Calls board's measures, its line under the row, and the chosen wash and line, in every theme", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-link-row--stacked', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-link-row--stacked', 'flex-direction', v), 'column');
  assert.equal(ruleValue(sheet, '.anser-link-row--stacked', 'gap', v), '6px');
  assert.equal(ruleValue(sheet, '.anser-link-row--stacked', 'padding', v), '12px 14px');
  assert.equal(ruleValue(sheet, '.anser-link-row--stacked', 'min-height', v), '64px');
  assert.equal(ruleValue(sheet, '.anser-link-row__top', 'justify-content', v), 'space-between');
  assert.equal(ruleValue(sheet, '.anser-link-row__top', 'gap', v), '8px');
  assert.equal(ruleValue(sheet, '.anser-link-row--stacked .anser-link-row__meta', 'width', v), 'auto');
  const phone = sheet.find((r) => r.media === '@media (max-width: 719.98px)' && r.selectors.includes('.anser-link-row--stacked'));
  assert.deepEqual(new Map(phone?.decls ?? []), new Map([['padding', '10px 4px'], ['border-radius', '0']]));
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-link-row--stacked', 'box-shadow', t), `inset 0 -1px 0 ${t.get('--a-border')}`, name);
    assert.equal(ruleValue(sheet, '.anser-link-row--stacked[aria-current="true"]', 'background', t), t.get('--a-accent-wash'), name);
    assert.equal(ruleValue(sheet, '.anser-link-row--stacked[aria-current="true"]', 'box-shadow', t), `inset 0 0 0 2px ${t.get('--a-chosen-line')}`, name);
  }
});

// BO-939: the start row, as the Bookings board draws a job, and a row that goes nowhere.

test('LinkRow start: the start part before the title and note, then the end; with no href a div and no link', () => {
  const props = {
    tone: 'raised',
    start: '8:30',
    title: 'Rachel Doyle · Boiler repair',
    note: '8:30 to 9:30 · B13 9DN',
    end: 'Booked on a call',
  };
  const row = html(h(LinkRow, props));
  assert.equal(
    row,
    '<div class="anser-link-row anser-link-row--raised anser-link-row--start"><span class="anser-link-row__start">8:30</span><span class="anser-link-row__body"><span class="anser-link-row__title">Rachel Doyle · Boiler repair</span><span class="anser-link-row__note">8:30 to 9:30 · B13 9DN</span></span><span class="anser-link-row__end">Booked on a call</span></div>',
  );
  assert.equal(anchors(row), 0);
  const linked = html(h(LinkRow, { ...props, href: '/x' }));
  assert.match(linked, /^<a class="anser-link-row anser-link-row--raised anser-link-row--start" href="\/x"><span class="anser-link-row__start">8:30<\/span>/);
  assert.equal(anchors(linked), 1);
  const cancelled = html(h(LinkRow, { ...props, end: h(Badge, { tone: 'quiet', dot: true }, 'Cancelled') }));
  assert.match(cancelled, /<span class="anser-link-row__end"><span class="anser-badge[^"]*"[^>]*>.*Cancelled<\/span><\/span><\/div>$/);
});

test('LinkRow: with no href the row is a div whatever its form, attributes on it; with no start no start class', () => {
  assert.equal(
    html(h(LinkRow, { title: 'Withheld', 'data-booking': 'b1' })),
    '<div class="anser-link-row" data-booking="b1"><span class="anser-link-row__body"><span class="anser-link-row__title">Withheld</span></span></div>',
  );
  assert.equal(
    html(h(LinkRow, { layout: 'stacked', title: 'Withheld' })),
    '<div class="anser-link-row anser-link-row--stacked"><span class="anser-link-row__top"><span class="anser-link-row__title">Withheld</span></span></div>',
  );
  // A start part is the inline row's: the stacked row draws none.
  assert.ok(!html(h(LinkRow, { layout: 'stacked', href: '/x', start: '9:00', title: 'A' })).includes('anser-link-row__start'));
  assert.ok(!html(h(LinkRow, { layout: 'stacked', href: '/x', start: '9:00', title: 'A' })).includes('anser-link-row--start'));
});

test('LinkList start: rows 8px apart, the class beside the tone', () => {
  const list = html(h(LinkList, { start: true, 'aria-label': 'Wednesday' }, h(LinkRow, { key: 'a', tone: 'raised', start: '9:00', title: 'A' })));
  assert.match(list, /^<ul class="anser-link-list anser-link-list--start" aria-label="Wednesday"><li class="anser-link-list__item"><div class="anser-link-row anser-link-row--raised anser-link-row--start">/);
  assert.match(html(h(LinkList, { tone: 'raised', start: true })), /^<ul class="anser-link-list anser-link-list--raised anser-link-list--start">/);
  assert.equal(html(h(LinkList, {})), '<ul class="anser-link-list"></ul>');
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-link-list--start', 'gap', v), '8px');
});

test("LinkRow start: the Bookings board's measures, the phone rule, and its colours tokens in every theme", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-link-row--start', 'grid-template-columns', v), '72px minmax(0, 1fr)');
  assert.equal(ruleValue(sheet, '.anser-link-row--start', 'gap', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-link-row--start', 'min-height', v), '64px');
  assert.equal(ruleValue(sheet, '.anser-link-row--start', 'padding', v), '10px 16px');
  assert.equal(ruleValue(sheet, '.anser-link-row__start', 'font-size', v), '1.0625rem');
  assert.equal(ruleValue(sheet, '.anser-link-row__start', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-link-row__start', 'font-variant-numeric', v), 'tabular-nums');
  assert.equal(ruleValue(sheet, '.anser-link-row--start .anser-link-row__end', 'font-size', v), '0.8125rem');
  // The start row's measures win over the raised tone's: its rule comes after.
  const at = (selector) => sheet.findIndex((r) => r.media === null && r.selectors.includes(selector));
  assert.ok(at('.anser-link-row--start') > at('.anser-link-row--raised'));
  const phone = sheet.filter((r) => r.media === '@media (max-width: 719.98px)');
  const startPhone = phone.find((r) => r.selectors.includes('.anser-link-row--start'));
  assert.deepEqual(
    new Map(startPhone?.decls ?? []),
    new Map([['grid-auto-flow', 'row'], ['grid-template-columns', '56px minmax(0, 1fr)'], ['gap', '4px 12px'], ['padding', '10px 12px']]),
  );
  const endPhone = phone.find((r) => r.selectors.includes('.anser-link-row--start > .anser-link-row__end'));
  assert.deepEqual(new Map(endPhone?.decls ?? []), new Map([['grid-column', '2'], ['justify-self', 'start']]));
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-link-row--start .anser-link-row__end', 'color', t), t.get('--a-text-secondary'), name);
  }
});
