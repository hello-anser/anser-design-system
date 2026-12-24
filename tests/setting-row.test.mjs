// BO-954: a setting's row, and its list, as the Settings and Call settings
// boards draw them, so the app stops drawing its own.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Badge, Button, Icon, SettingList, SettingRow, Switch } from '../dist/index.js';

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

test('SettingRow: a title alone is one row holding its words and nothing else', () => {
  assert.equal(
    html(h(SettingRow, { title: 'No calendar connected' })),
    '<div class="anser-setting-row"><span class="anser-setting-row__words"><span class="anser-setting-row__title">No calendar connected</span></span></div>',
  );
});

test('SettingRow: the note under the title, only when given', () => {
  assert.equal(
    html(h(SettingRow, { title: 'Your client list', note: 'Every client, in the columns Import reads back.' })),
    '<div class="anser-setting-row"><span class="anser-setting-row__words"><span class="anser-setting-row__title">Your client list</span><span class="anser-setting-row__note">Every client, in the columns Import reads back.</span></span></div>',
  );
  assert.ok(!html(h(SettingRow, { title: 'A' })).includes('anser-setting-row__note'));
});

test('SettingRow: a switch on the right, after the words, in the end part', () => {
  const markup = html(
    h(
      SettingRow,
      { title: 'Two-step sign-in', note: 'A code from your authenticator app every time you sign in.' },
      h(Switch, { 'aria-label': 'Two-step sign-in', checked: true }),
    ),
  );
  assert.match(
    markup,
    /^<div class="anser-setting-row"><span class="anser-setting-row__words"><span class="anser-setting-row__title">Two-step sign-in<\/span><span class="anser-setting-row__note">A code from your authenticator app every time you sign in\.<\/span><\/span><div class="anser-setting-row__end"><button [^>]*role="switch"[^>]*aria-checked="true"/,
  );
  assert.ok(markup.endsWith('</button></div></div>'));
  assert.ok(!markup.includes('anser-setting-row__state'));
});

test('SettingRow: a read-only state in its own part, after the words and before any control, never the title', () => {
  const markup = html(h(SettingRow, { title: 'Sean Doyle (you)', note: 'sean@doyleplumbing.co.uk', state: 'Owner' }));
  assert.equal(
    markup,
    '<div class="anser-setting-row"><span class="anser-setting-row__words"><span class="anser-setting-row__title">Sean Doyle (you)</span><span class="anser-setting-row__note">sean@doyleplumbing.co.uk</span></span><span class="anser-setting-row__state">Owner</span></div>',
  );
  const both = html(h(SettingRow, { title: 'Recovery codes', state: '8 of 10 left' }, h(Button, { variant: 'ghost' }, 'Make new codes')));
  assert.ok(both.indexOf('anser-setting-row__state') < both.indexOf('anser-setting-row__end'));
  assert.ok(!html(h(SettingRow, { title: 'A' })).includes('anser-setting-row__end'));
});

test('SettingRow: an id and any other attribute reach the row, a class beside its own', () => {
  assert.equal(
    html(h(SettingRow, { id: 'password-row', 'data-row': 'password', 'aria-label': 'Password', className: 'extra', title: 'Password' })),
    '<div class="anser-setting-row extra" id="password-row" data-row="password" aria-label="Password"><span class="anser-setting-row__words"><span class="anser-setting-row__title">Password</span></span></div>',
  );
});

test('SettingRow: the inset and plain tones, and a lead before the words', () => {
  assert.match(html(h(SettingRow, { tone: 'inset', title: 'A' })), /^<div class="anser-setting-row anser-setting-row--inset">/);
  assert.match(html(h(SettingRow, { tone: 'plain', title: 'A' })), /^<div class="anser-setting-row anser-setting-row--plain">/);
  const ticked = html(h(SettingRow, { tone: 'plain', lead: h(Icon, { name: 'check' }), title: 'Safety checks', note: 'It stays professional.' }));
  assert.match(
    ticked,
    /^<div class="anser-setting-row anser-setting-row--plain anser-setting-row--lead"><span class="anser-setting-row__lead"><svg [^]*<\/svg><\/span><span class="anser-setting-row__words"><span class="anser-setting-row__title">Safety checks<\/span>/,
  );
  assert.ok(!html(h(SettingRow, { title: 'A' })).includes('anser-setting-row__lead'));
});

test('SettingList: one row an item, the tone on the list, attributes on the list', () => {
  const list = html(
    h(
      SettingList,
      { tone: 'inset', 'aria-label': 'Recording' },
      h(SettingRow, { key: 'a', tone: 'inset', title: 'Callers are told at the start' }, h(Switch, { locked: true })),
      h(SettingRow, { key: 'b', tone: 'inset', title: 'Delete it if a caller objects' }),
    ),
  );
  assert.match(list, /^<ul class="anser-setting-list anser-setting-list--inset" aria-label="Recording"><li class="anser-setting-list__item"><div class="anser-setting-row anser-setting-row--inset">/);
  assert.equal((list.match(/<li /g) ?? []).length, 2);
  assert.match(html(h(SettingList, null, h(SettingRow, { title: 'A' }))), /^<ul class="anser-setting-list"><li /);
  assert.match(html(h(SettingList, { tone: 'plain' }, h(SettingRow, { title: 'A' }))), /^<ul class="anser-setting-list anser-setting-list--plain"><li /);
});

test("SettingList: a tight plain list's rows sit 14px apart, a plain list's 16px, its markup as before (BO-993)", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-setting-list--plain', 'gap', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-setting-list--plain.anser-setting-list--tight', 'gap', v), '14px');
  const row = h(SettingRow, { tone: 'plain', title: 'Pass a call to any number you name' });
  assert.equal(
    html(h(SettingList, { tone: 'plain' }, row)),
    '<ul class="anser-setting-list anser-setting-list--plain"><li class="anser-setting-list__item"><div class="anser-setting-row anser-setting-row--plain"><span class="anser-setting-row__words"><span class="anser-setting-row__title">Pass a call to any number you name</span></span></div></li></ul>',
  );
  assert.equal(
    html(h(SettingList, { tone: 'plain', spacing: 'tight', 'aria-label': 'On the way' }, row)),
    html(h(SettingList, { tone: 'plain', 'aria-label': 'On the way' }, row)).replace(
      'anser-setting-list--plain"',
      'anser-setting-list--plain anser-setting-list--tight"',
    ),
  );
});

test("SettingRow: the Settings board's measures, the words wrapping and the control never shrinking", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-setting-row', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-setting-row', 'align-items', v), 'center');
  assert.equal(ruleValue(sheet, '.anser-setting-row', 'justify-content', v), 'space-between');
  assert.equal(ruleValue(sheet, '.anser-setting-row', 'gap', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-setting-row', 'min-height', v), '52px');
  assert.equal(ruleValue(sheet, '.anser-setting-row', 'padding', v), '4px 0');
  assert.equal(ruleValue(sheet, '.anser-setting-row__words', 'min-width', v), '0');
  assert.equal(ruleValue(sheet, '.anser-setting-row__words', 'overflow-wrap', v), 'anywhere');
  assert.equal(ruleValue(sheet, '.anser-setting-row__words', 'gap', v), '2px');
  assert.equal(ruleValue(sheet, '.anser-setting-row__title', 'font-size', v), '0.9375rem');
  assert.equal(ruleValue(sheet, '.anser-setting-row__title', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-setting-row__note', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-setting-row__state', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-setting-row__state', 'text-align', v), 'right');
  assert.equal(ruleValue(sheet, '.anser-setting-row__state', 'max-width', v), '50%');
  // BO-964: the state keeps its own width up to half the row, so a long note
  // (Billing's switch sentences) wraps beside it rather than squeezing it to nothing.
  assert.equal(ruleValue(sheet, '.anser-setting-row__state', 'flex', v), '0 0 auto');
  assert.equal(ruleValue(sheet, '.anser-setting-row__end', 'flex-shrink', v), '0');
  // Record calls' well (CallSettings.dc.html): 14px 16px, top-aligned, 24px apart, a line between rows only.
  assert.equal(ruleValue(sheet, '.anser-setting-row--inset', 'padding', v), '14px 16px');
  assert.equal(ruleValue(sheet, '.anser-setting-row--inset', 'align-items', v), 'flex-start');
  assert.equal(ruleValue(sheet, '.anser-setting-row--inset', 'gap', v), '24px');
  assert.equal(ruleValue(sheet, '.anser-setting-row--inset', 'box-shadow', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-setting-list--inset', 'border-radius', v), '12px');
  // The Always on card: a 32px tile, 12px before the words, the rows 16px apart with no line.
  assert.equal(ruleValue(sheet, '.anser-setting-row--plain', 'box-shadow', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-setting-row--plain', 'padding', v), '0');
  assert.equal(ruleValue(sheet, '.anser-setting-row--lead', 'gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-setting-row__lead', 'width', v), '32px');
  assert.equal(ruleValue(sheet, '.anser-setting-row__lead', 'height', v), '32px');
  assert.equal(ruleValue(sheet, '.anser-setting-list--plain', 'gap', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-setting-list', 'list-style', v), 'none');
});

test('SettingRow: every colour a token, in every theme: the ink, the secondary text, the line, the well and the tick', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-setting-row', 'box-shadow', t), `inset 0 -1px 0 ${t.get('--a-border')}`, name);
    assert.equal(ruleValue(sheet, '.anser-setting-row__title', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-setting-row__note', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-setting-row__state', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-setting-list--inset', 'background', t), t.get('--a-surface-raised'), name);
    assert.equal(
      ruleValue(sheet, '.anser-setting-list--inset > .anser-setting-list__item + .anser-setting-list__item', 'box-shadow', t),
      `inset 0 1px 0 ${t.get('--a-border')}`,
      name,
    );
    assert.equal(ruleValue(sheet, '.anser-setting-row__lead', 'background', t), t.get('--a-surface'), name);
    assert.equal(ruleValue(sheet, '.anser-setting-row__lead', 'color', t), t.get('--a-status-booked-text'), name);
  }
  const own = readFileSync(new URL('../src/components/SettingRow/setting-row.css', import.meta.url), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(own), 'no hex in the row');
});

test("SettingRow: the Rules board's flush row, edge to edge, at least 72px, padding 8px 24px, a line above it (BO-960)", () => {
  const markup = html(h(SettingRow, { tone: 'flush', title: 'How it speaks', note: 'The tone of voice it uses with your callers.' }, h('select', { name: 'communication_style' })));
  assert.equal(
    markup,
    '<div class="anser-setting-row anser-setting-row--flush"><span class="anser-setting-row__words"><span class="anser-setting-row__title">How it speaks</span><span class="anser-setting-row__note">The tone of voice it uses with your callers.</span></span><div class="anser-setting-row__end"><select name="communication_style"></select></div></div>',
  );
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-setting-row--flush', 'min-height', v), '72px');
  assert.equal(ruleValue(sheet, '.anser-setting-row--flush', 'padding', v), '8px 24px');
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-setting-row--flush', 'box-shadow', t), `inset 0 1px 0 ${t.get('--a-border')}`, name);
  }
});

test('SettingRow: with an onClick the whole row is one button, its aria passed through, ending in the state then a chevron (BO-960)', () => {
  const markup = html(
    h(
      SettingRow,
      {
        tone: 'flush',
        title: 'Angry callers',
        note: 'It stays calm and offers a callback.',
        state: h(Badge, { tone: 'booked' }, 'On'),
        onClick: () => {},
        'aria-haspopup': 'dialog',
        id: 'angry-row',
      },
      h(Switch, { 'aria-label': 'never drawn' }),
    ),
  );
  assert.match(
    markup,
    /^<button type="button" class="anser-setting-row anser-setting-row--flush anser-setting-row--button" aria-haspopup="dialog" id="angry-row"><span class="anser-setting-row__words"><span class="anser-setting-row__title">Angry callers<\/span><span class="anser-setting-row__note">It stays calm and offers a callback\.<\/span><\/span><span class="anser-setting-row__opens"><span class="anser-setting-row__state"><span class="anser-badge[^"]*">On<\/span><\/span><svg class="anser-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1\.75"[^>]*data-icon="chevron-right"[^>]*>.*<\/svg><\/span><\/button>$/,
  );
  // One button, and nothing to press inside it: a button row draws no children.
  assert.equal((markup.match(/<button/g) ?? []).length, 1);
  assert.ok(!markup.includes('role="switch"'));
  assert.ok(!markup.includes('anser-setting-row__end'));
  // With no state, still the chevron at its end.
  assert.match(html(h(SettingRow, { title: 'Pronunciation', onClick: () => {} })), /<span class="anser-setting-row__opens"><svg [^>]*data-icon="chevron-right"/);
  // Without one it is the plain row, a div with no chevron.
  const plain = html(h(SettingRow, { tone: 'flush', title: 'Angry callers', state: 'Off' }));
  assert.match(plain, /^<div class="anser-setting-row anser-setting-row--flush">/);
  assert.ok(!plain.includes('chevron-right'));
});

test("SettingRow: the button row's hover, focus ring and chevron are the design system's, every colour a token (BO-960)", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-setting-row--button', 'width', v), '100%');
  assert.equal(ruleValue(sheet, '.anser-setting-row--button', 'cursor', v), 'pointer');
  assert.equal(ruleValue(sheet, '.anser-setting-row--button', 'text-align', v), 'left');
  assert.equal(ruleValue(sheet, '.anser-setting-row--button:focus-visible', 'outline', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-setting-row__opens', 'gap', v), '10px');
  assert.equal(ruleValue(sheet, '.anser-setting-row__opens', 'flex-shrink', v), '0');
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-setting-row--button:hover', 'background', t), t.get('--a-surface-raised'), name);
    assert.equal(
      ruleValue(sheet, '.anser-setting-row--flush.anser-setting-row--button:focus-visible', 'box-shadow', t),
      `inset 0 1px 0 ${t.get('--a-border')}, ${t.get('--a-focus')}`,
      name,
    );
    assert.equal(ruleValue(sheet, '.anser-setting-row__opens', 'color', t), t.get('--a-text-secondary'), name);
  }
});

test('SettingRow: rendered to a string on the server, with no state of its own', () => {
  const page = renderToString(h(SettingRow, { title: 'Your client list' }, h('a', { href: '/app/callers/export', download: true }, 'Download')));
  assert.match(page, /<div class="anser-setting-row__end"><a href="\/app\/callers\/export" download="">Download<\/a><\/div>/);
});
