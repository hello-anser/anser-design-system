// BO-455 and BO-456: the Sidebar board's minutes card above the account row,
// and the Phone board's bottom bar with its More sheet, read from the built
// sheet in every theme context rather than trusted.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import {
  BottomBar,
  BottomBarItem,
  BottomBarMore,
  Sidebar,
  SidebarAccount,
  SidebarItem,
  SidebarMeter,
  SidebarSection,
} from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));

const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'OS dark, nothing stamped': { osDark: true },
};
const DARK = new Set(['dark', 'dark provider under a light root', 'OS dark, nothing stamped']);

// ------------------------------------------------------------- SidebarMeter

test('SidebarMeter: the label, "used of included", the note, and a meter a screen reader can read', () => {
  const markup = html(h(SidebarMeter, { label: 'Minutes', value: 312, max: 500, valueText: '312 of 500', note: 'Solo plan · resets 1 Dec' }));
  assert.match(markup, /class="anser-sidebar-meter"/);
  assert.match(markup, /<span>Minutes<\/span><span class="anser-sidebar-meter__value">312 of 500<\/span>/);
  assert.match(markup, /class="anser-sidebar-meter__note">Solo plan · resets 1 Dec</);
  assert.match(markup, /role="meter"/);
  assert.match(markup, /aria-label="Minutes"/);
  assert.match(markup, /aria-valuemin="0"/);
  assert.match(markup, /aria-valuemax="500"/);
  assert.match(markup, /aria-valuenow="312"/);
  assert.match(markup, /aria-valuetext="312 of 500"/);
  assert.match(markup, /class="anser-sidebar-meter__fill" style="width:62.4%"/);
});

test('SidebarMeter: the bar is full at the allowance and stays full past it; empty with nothing used', () => {
  const fill = (props) => /anser-sidebar-meter__fill" style="width:([^"]*)"/.exec(html(h(SidebarMeter, { label: 'Minutes', ...props })))?.[1];
  assert.equal(fill({ value: 500, max: 500 }), '100%');
  assert.equal(fill({ value: 640, max: 500 }), '100%');
  assert.equal(fill({ value: 0, max: 500 }), '0%');
  assert.equal(fill({ value: -3, max: 500 }), '0%');
  assert.equal(fill({ value: 0, max: 0 }), '0%');
  assert.equal(fill({ value: 5, max: 0 }), '100%');
  // Past the allowance the meter's value stays inside its range; the words say the rest.
  const over = html(h(SidebarMeter, { label: 'Minutes', value: 640, max: 500 }));
  assert.match(over, /aria-valuenow="500"/);
  assert.match(over, /aria-valuetext="640 of 500"/);
  // No note given, no note drawn.
  assert.doesNotMatch(html(h(SidebarMeter, { label: 'Minutes', value: 1, max: 2 })), /anser-sidebar-meter__note/);
});

test('SidebarMeter: 16px in, the 20px radius on the raised surface with a hairline, a 6px blue bar; hidden when the rail folds', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter', 'padding', v), '1rem', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter', 'border-radius', v), '20px', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter', 'background', v), dark ? '#15173A' : '#F5F7FB', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter', 'border', v), `1px solid ${dark ? '#2A2C4E' : '#E4E8F0'}`, name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter', 'font-size', v), '0.8125rem', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter', 'color', v), dark ? '#A7AEC9' : '#4A4C68', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter__track', 'height', v), '6px', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter__track', 'background', v), dark ? '#2A2C4E' : '#E4E8F0', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-meter__fill', 'background', v), '#1AA7FE', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-sidebar-meter__value', 'font-variant-numeric', v), 'tabular-nums');
  assert.equal(ruleValue(sheet, '.anser-sidebar--collapsed .anser-sidebar-meter', 'display', v), 'none');
  // The footer stacks the card over the account row with the rail's own 24px between them.
  assert.equal(ruleValue(sheet, '.anser-sidebar__footer', 'gap', v), '1.5rem');
  assert.equal(ruleValue(sheet, '.anser-sidebar__footer', 'flex-direction', v), 'column');
  // A rail shorter than its contents scrolls its nav rather than squeezing
  // the items under the card to their words.
  assert.equal(ruleValue(sheet, '.anser-sidebar__nav > *', 'flex-shrink', v), '0');
  assert.equal(ruleValue(sheet, '.anser-sidebar__nav', 'overflow-y', v), 'auto');
});

test('SidebarMeter: in the rail footer it sits above the account row', () => {
  const markup = html(
    h(Sidebar, {
      footer: h(
        'div',
        null,
        h(SidebarMeter, { label: 'Minutes', value: 312, max: 500 }),
        h(SidebarAccount, { initials: 'SD', name: 'Doyle Plumbing & Heating' }),
      ),
    }),
  );
  assert.ok(markup.indexOf('anser-sidebar-meter') < markup.indexOf('anser-sidebar-account'));
});

// ------------------------------------------------------------- BottomBar

const bar = (props = {}) =>
  html(
    h(
      BottomBar,
      props,
      h(BottomBarItem, { href: '/app', icon: h('svg', null) }, 'Home'),
      h(BottomBarItem, { href: '/app/calls', active: true, icon: h('svg', null) }, 'Calls'),
      h(BottomBarItem, { href: '/app/bookings' }, 'Bookings'),
      h(
        BottomBarMore,
        null,
        h(SidebarSection, { label: 'Your receptionist' }, h(SidebarItem, { href: '/app/rules' }, 'Rules')),
      ),
    ),
  );

test('BottomBar: a labelled nav of links, the current one marked, More last as a disclosure holding the rest', () => {
  const markup = bar();
  assert.match(markup, /^<nav aria-label="Main" class="anser-bottom-bar"><div class="anser-bottom-bar__tabs">/);
  assert.match(markup, /<a href="\/app\/calls" aria-current="page" class="anser-bottom-bar__item anser-bottom-bar__item--active"><span class="anser-bottom-bar__icon" aria-hidden="true"><svg><\/svg><\/span><span class="anser-bottom-bar__label">Calls<\/span><\/a>/);
  assert.match(markup, /<a href="\/app" class="anser-bottom-bar__item">/);
  // No icon given, no icon slot drawn.
  assert.match(markup, /<a href="\/app\/bookings" class="anser-bottom-bar__item"><span class="anser-bottom-bar__label">Bookings<\/span><\/a>/);
  assert.match(markup, /<details class="anser-bottom-bar__more"><summary class="anser-bottom-bar__item">/);
  assert.match(markup, /<span class="anser-bottom-bar__label">More<\/span><\/summary><div class="anser-bottom-bar__sheet"><div class="anser-sidebar-section">/);
  assert.match(markup, /M5 12h\.01M12 12h\.01M19 12h\.01/);
  assert.equal((markup.match(/aria-current="page"/g) ?? []).length, 1);
  assert.doesNotMatch(markup, /anser-bottom-bar__notice/);
});

test('BottomBar: More lit when the screen is one it lists, with its own label and glyph; a notice above the tabs', () => {
  const more = html(h(BottomBarMore, { active: true, label: 'Everything else', icon: h('svg', { 'data-glyph': 'more' }) }, 'Sheet'));
  // Current in the set of tabs; the page itself is the link inside the sheet.
  assert.match(more, /<summary class="anser-bottom-bar__item anser-bottom-bar__item--active" aria-current="true">/);
  assert.doesNotMatch(more, /aria-current="page"/);
  assert.match(more, /data-glyph="more"/);
  assert.doesNotMatch(more, /M5 12h\.01/);
  assert.match(more, />Everything else</);
  const noticed = bar({ notice: h('span', null, 'Fixture data') });
  assert.match(noticed, /<nav aria-label="Main" class="anser-bottom-bar"><div class="anser-bottom-bar__notice"><span>Fixture data<\/span><\/div><div class="anser-bottom-bar__tabs">/);
  assert.match(bar({ className: 'app-bar', 'aria-label': 'Phone menu' }), /^<nav aria-label="Phone menu" class="anser-bottom-bar app-bar">/);
});

test('BottomBar: fixed to the foot, equal columns, tabs 52px with 22px glyphs at 13px, the current one strong at 600', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-bottom-bar', 'background', v), dark ? '#0A0A2E' : '#FFFFFF', name);
    assert.equal(ruleValue(sheet, '.anser-bottom-bar', 'box-shadow', v), `inset 0 1px 0 ${dark ? '#2A2C4E' : '#E4E8F0'}`, name);
    assert.equal(ruleValue(sheet, '.anser-bottom-bar__item', 'color', v), dark ? '#A7AEC9' : '#4A4C68', name);
    assert.equal(ruleValue(sheet, '.anser-bottom-bar__item--active', 'color', v), dark ? '#F4F6FC' : '#0A0A2E', name);
    assert.equal(ruleValue(sheet, '.anser-bottom-bar__sheet', 'background', v), dark ? '#0A0A2E' : '#FFFFFF', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-bottom-bar', 'position', v), 'fixed');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar', 'bottom', v), '0');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__tabs', 'grid-auto-columns', v), 'minmax(0, 1fr)');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__item', 'min-height', v), '52px');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__item', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__item', 'font-weight', v), '400');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__item--active', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__icon', 'width', v), '22px');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__icon', 'height', v), '22px');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__item::-webkit-details-marker', 'display', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__sheet', 'position', v), 'absolute');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__sheet', 'bottom', v), '100%');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__sheet', 'overflow-y', v), 'auto');
  // The padding sits inside the height cap, so a long sheet stops short of
  // the top of the screen rather than running 48px past it.
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__sheet', 'box-sizing', v), 'border-box');
  assert.equal(ruleValue(sheet, '.anser-bottom-bar__sheet', 'max-height', v), 'calc(100dvh - 120px)');
});
