// BO-785: the rail and the state cards on Ali's canvas. The Sidebar board's
// rail (248px, folding to 94px with a tab, the account row at its foot), the
// Staff sidebar board's always-dark tone, the States board's empty and
// failed cards, and the Dock board's dark bar, read from the built sheet in
// every theme context rather than trusted.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Button, Sidebar, SidebarAccount, SidebarItem, SidebarSection, StateCard } from '../dist/index.js';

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
const DARK = new Set(['dark', 'dark provider under a light root', 'OS dark, nothing stamped']);

const rail = (props = {}) =>
  html(
    h(
      Sidebar,
      props,
      h(SidebarItem, { href: '/app', active: true }, 'Home'),
      h(SidebarSection, { label: 'Your receptionist' }, h(SidebarItem, { href: '/app/rules' }, 'Rules')),
    ),
  );
const attr = (markup, element, name) => {
  const tag = new RegExp(`<${element}\\b[^>]*>`).exec(markup)?.[0] ?? '';
  return new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1];
};
const foldTab = (markup) => /<button[^>]*class="anser-sidebar__fold"[^>]*>/.exec(markup)?.[0] ?? null;

// ------------------------------------------------------------- Sidebar

test('Sidebar: 248px open and 94px folded, the folded class only when folded', () => {
  const open = rail();
  assert.match(attr(open, 'aside', 'style'), /width:248px;flex:0 0 248px/);
  assert.equal(attr(open, 'aside', 'class'), 'anser-sidebar');
  const folded = rail({ collapsed: true });
  assert.match(attr(folded, 'aside', 'style'), /width:94px;flex:0 0 94px/);
  assert.equal(attr(folded, 'aside', 'class'), 'anser-sidebar anser-sidebar--collapsed');
});

test('Sidebar: open shows the wordmark; folded shows the mark alone', () => {
  const open = rail();
  assert.match(open, /class="anser-sidebar__brand"><span class="anser-wordmark"/);
  assert.doesNotMatch(open, /anser-wordmark--mark/);
  const folded = rail({ collapsed: true, header: h('span', null, 'A custom header') });
  assert.match(folded, /anser-wordmark anser-wordmark--mark/);
  assert.doesNotMatch(folded, /A custom header/);
  assert.equal((folded.match(/class="anser-wordmark[ "]/g) ?? []).length, 1);
  assert.doesNotMatch(rail({ header: null }), /anser-sidebar__header/);
  assert.doesNotMatch(rail({ header: null, collapsed: true }), /anser-sidebar__header/);
});

test('Sidebar: the fold tab says which way it goes, with aria-expanded, and is there only with a handler', () => {
  const noop = () => {};
  const open = foldTab(rail({ onCollapsedChange: noop }));
  assert.ok(open, 'no fold tab on an open rail with a handler');
  assert.match(open, /type="button"/);
  assert.match(open, /aria-expanded="true"/);
  assert.match(open, /aria-label="Fold the menu"/);
  assert.match(open, /title="Fold the menu"/);
  const folded = foldTab(rail({ collapsed: true, onCollapsedChange: noop }));
  assert.match(folded, /aria-expanded="false"/);
  assert.match(folded, /aria-label="Open the menu"/);
  // Without a handler there is nothing to press: no tab, and the mark is not a button.
  assert.equal(foldTab(rail()), null);
  assert.equal(foldTab(rail({ collapsed: true })), null);
  assert.doesNotMatch(rail({ collapsed: true }), /anser-sidebar__open/);
  // Folded with a handler, the mark opens the rail too.
  assert.match(
    rail({ collapsed: true, onCollapsedChange: noop }),
    /<button type="button" class="anser-sidebar__open" aria-label="Open the menu" title="Open the menu"><span class="anser-wordmark anser-wordmark--mark"/,
  );
});

test('Sidebar: the fold tab asks for the other state, and the folded mark asks to open', () => {
  const calls = [];
  const onCollapsedChange = (next) => calls.push(next);
  const tabOf = (el) => el.props.children.find((child) => child && child.props && child.props.className === 'anser-sidebar__fold');
  tabOf(Sidebar({ onCollapsedChange })).props.onClick();
  tabOf(Sidebar({ collapsed: true, onCollapsedChange })).props.onClick();
  const header = Sidebar({ collapsed: true, onCollapsedChange }).props.children[0];
  header.props.children.props.children.props.onClick();
  assert.deepEqual(calls, [true, false, false]);
});

test('Sidebar: tone="staff" is dark on its own element with a Staff chip; the default is neither', () => {
  const staff = rail({ tone: 'staff' });
  assert.equal(attr(staff, 'aside', 'data-theme'), 'dark');
  assert.equal(attr(staff, 'aside', 'class'), 'anser-sidebar anser-sidebar--staff');
  assert.match(staff, /<span class="anser-wordmark"[^]*<\/span><span class="anser-sidebar__chip">Staff<\/span>/);
  assert.equal(attr(staff, 'nav', 'aria-label'), 'Staff');
  const customer = rail();
  assert.equal(attr(customer, 'aside', 'data-theme'), undefined);
  assert.doesNotMatch(customer, /Staff/);
  assert.equal(attr(customer, 'nav', 'aria-label'), 'Main');
  // Folded, the staff rail keeps its theme and loses the chip with the wordmark.
  const folded = rail({ tone: 'staff', collapsed: true });
  assert.equal(attr(folded, 'aside', 'data-theme'), 'dark');
  assert.doesNotMatch(folded, /anser-sidebar__chip/);
});

test('Sidebar: the staff rail reads the dark tokens on a light page', () => {
  // The aside carries data-theme="dark", so its own element resolves the
  // dark block whatever the provider above it says.
  for (const name of ['light', 'nothing stamped, OS light']) {
    const page = themeVars(sheet, CONTEXTS[name]);
    const v = themeVars(sheet, { ...CONTEXTS[name], providerTheme: 'dark' });
    assert.equal(page.get('--a-surface'), '#FFFFFF', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar', 'background', v), '#0A0A2E', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar', 'color', v), '#F4F6FC', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar__chip', 'background', v), '#1AA7FE', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar__chip', 'color', v), '#0A0A2E', name);
  }
  assert.equal(ruleValue(sheet, '.anser-sidebar--staff', 'border-right', themeVars(sheet, CONTEXTS.light)), '0');
});

test('Sidebar: each item is 44px tall at 15px with a 12px radius, the active one raised with a hairline', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-item', 'height', v), '44px', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-item', 'font-size', v), '0.9375rem', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-item', 'border-radius', v), '12px', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-item', 'color', v), dark ? '#A7AEC9' : '#4A4C68', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-item--active', 'background', v), dark ? '#15173A' : '#F5F7FB', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-item--active', 'color', v), dark ? '#F4F6FC' : '#0A0A2E', name);
    assert.equal(
      ruleValue(sheet, '.anser-sidebar-item--active', 'box-shadow', v),
      `inset 0 0 0 1px ${dark ? '#2A2C4E' : '#E4E8F0'}`,
      name,
    );
    assert.equal(ruleValue(sheet, '.anser-sidebar', 'background', v), dark ? '#0A0A2E' : '#FFFFFF', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-sidebar-item__icon', 'width', v), '20px');
  assert.equal(ruleValue(sheet, '.anser-sidebar__fold', 'width', v), '18px');
  assert.equal(ruleValue(sheet, '.anser-sidebar__fold', 'height', v), '44px');
  assert.equal(ruleValue(sheet, '.anser-sidebar--collapsed .anser-sidebar-item', 'width', v), '44px');
});

test('Sidebar: folded, the words stay for a screen reader and the counts and the action go', () => {
  const hidden = sheet.find((r) => r.selectors.includes('.anser-sidebar--collapsed .anser-sidebar-item__label'));
  assert.ok(hidden, 'no rule hides the folded labels');
  for (const sel of ['.anser-sidebar--collapsed .anser-sidebar-section__label', '.anser-sidebar--collapsed .anser-sidebar-account__text']) {
    assert.ok(hidden.selectors.includes(sel), `${sel} is not hidden with the labels`);
  }
  const decl = Object.fromEntries(hidden.decls);
  assert.equal(decl.position, 'absolute');
  assert.equal(decl.width, '1px');
  assert.equal(decl['clip-path'], 'inset(50%)');
  assert.notEqual(decl.display, 'none');
  const gone = sheet.find((r) => r.selectors.includes('.anser-sidebar--collapsed .anser-sidebar-item__badge'));
  assert.deepEqual(gone.selectors.sort(), [
    '.anser-sidebar--collapsed .anser-sidebar-account__action',
    '.anser-sidebar--collapsed .anser-sidebar-item__badge',
  ]);
  assert.deepEqual(gone.decls, [['display', 'none']]);
  // The words are still in the markup, folded.
  assert.match(rail({ collapsed: true }), />Home<\/span>/);
});

test('SidebarItem: a title for the folded rail\'s tooltip, on a link and on a button', () => {
  assert.match(html(h(SidebarItem, { href: '/app/calls', title: 'Calls' }, 'Calls')), /<a class="anser-sidebar-item" href="\/app\/calls" title="Calls">/);
  assert.match(html(h(SidebarItem, { title: 'Calls' }, 'Calls')), /<button type="button" class="anser-sidebar-item" title="Calls">/);
  assert.doesNotMatch(html(h(SidebarItem, { href: '/app' }, 'Home')), /title=/);
});

test('SidebarSection: an icon before the label, hidden from a screen reader', () => {
  const markup = html(h(SidebarSection, { label: 'Superadmin only', icon: h('svg', null) }, 'items'));
  assert.match(markup, /<div class="anser-sidebar-section__label"><span class="anser-sidebar-section__icon" aria-hidden="true"><svg><\/svg><\/span>Superadmin only<\/div>/);
  assert.doesNotMatch(html(h(SidebarSection, { label: 'Business' })), /__icon/);
});

test('SidebarAccount: the initials, the business, the person and role, a badge above and an action under them', () => {
  const markup = html(
    h(SidebarAccount, {
      initials: 'SD',
      name: 'Doyle Plumbing & Heating',
      detail: 'Sean Doyle · Owner',
      badge: h('span', { className: 'b' }, 'Fixture data'),
      action: h(Button, { type: 'submit', variant: 'ghost', size: 'sm' }, 'Sign out'),
      title: 'Sean Doyle, Owner',
    }),
  );
  assert.match(markup, /^<div class="anser-sidebar-account" title="Sean Doyle, Owner">/);
  assert.match(markup, /<div class="anser-sidebar-account__badge"><span class="b">Fixture data<\/span><\/div><div class="anser-sidebar-account__row">/);
  assert.match(markup, /<span class="anser-sidebar-account__initials" aria-hidden="true">SD<\/span>/);
  assert.match(markup, /<span class="anser-sidebar-account__name">Doyle Plumbing &amp; Heating<\/span><span class="anser-sidebar-account__detail">Sean Doyle · Owner<\/span>/);
  assert.match(markup, /<span class="anser-sidebar-account__action"><button[^>]*type="submit"[^>]*>Sign out<\/button><\/span>/);
  const bare = html(h(SidebarAccount, { initials: 'AA', name: 'Ali Abood' }));
  assert.doesNotMatch(bare, /__badge|__detail|__action/);
});

test('SidebarAccount: the board\'s row, 36px initials, a 15px name over a 13px line', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-account__initials', 'width', v), '36px', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-account__initials', 'background', v), dark ? '#15173A' : '#F5F7FB', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-account__initials', 'border', v), `1px solid ${dark ? '#2A2C4E' : '#E4E8F0'}`, name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-account__name', 'font-size', v), '0.9375rem', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-account__detail', 'font-size', v), '0.8125rem', name);
    assert.equal(ruleValue(sheet, '.anser-sidebar-account__detail', 'color', v), dark ? '#A7AEC9' : '#4A4C68', name);
  }
  // The badge is never hidden when folded: it wraps instead.
  const wrap = ruleValue(sheet, '.anser-sidebar--collapsed .anser-sidebar-account__badge > *', 'white-space', themeVars(sheet, CONTEXTS.light));
  assert.equal(wrap, 'normal');
  for (const r of sheet) {
    if (!r.selectors.some((s) => s.includes('anser-sidebar-account__badge'))) continue;
    for (const [p, val] of r.decls) assert.ok(!(p === 'display' && val === 'none'), `${r.selectors} hides the badge`);
  }
  // The action takes its own line, starting where the words start, so a
  // business's name has the row's width rather than what Sign out leaves.
  const light = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-sidebar-account__row', 'flex-wrap', light), 'wrap');
  // ...and the words grow from nothing, so a long name wraps beside the
  // initials instead of taking the line under them.
  assert.equal(ruleValue(sheet, '.anser-sidebar-account__text', 'flex', light), '1 1 0');
  assert.equal(ruleValue(sheet, '.anser-sidebar-account__action', 'flex', light), '1 0 100%');
  assert.match(ruleValue(sheet, '.anser-sidebar-account__action', 'padding-left', light), /^calc\(36px \+ /);
  assert.equal(ruleValue(sheet, '.anser-sidebar-account__action .anser-btn', 'padding-left', light), '0');
});

// ------------------------------------------------------------- StateCard

test('StateCard: empty, the icon in its tile, the title, the sentence and the action', () => {
  const markup = html(
    h(
      StateCard,
      { variant: 'empty', icon: h('svg', null), title: 'No calls yet', actions: h(Button, { variant: 'primary' }, 'Ring your number') },
      'Nothing has come in since you switched on. Ring your own number to check it is forwarding.',
    ),
  );
  assert.match(markup, /^<section class="anser-state-card anser-state-card--empty"><span class="anser-state-card__icon" aria-hidden="true"><svg><\/svg><\/span>/);
  assert.match(markup, /<h2 class="anser-state-card__title">No calls yet<\/h2>/);
  assert.match(markup, /<p class="anser-state-card__text">Nothing has come in since you switched on\./);
  assert.match(markup, /<div class="anser-state-card__actions"><button class="anser-btn anser-btn--primary anser-btn--md">Ring your number<\/button><\/div><\/section>$/);
  assert.doesNotMatch(markup, /__status/);
});

test('StateCard: failed, what failed in words after a dot, and two actions', () => {
  const markup = html(
    h(
      StateCard,
      {
        variant: 'failed',
        status: 'Handover failed',
        title: 'We could not reach you',
        actions: [h(Button, { key: 'a', variant: 'neutral' }, 'Check the number'), h('a', { key: 'b', href: '/app/calls' }, 'See the call')],
      },
      'We could not reach you at 07700 900461, so the caller was told you would ring back.',
    ),
  );
  assert.match(markup, /^<section class="anser-state-card anser-state-card--failed"><span class="anser-state-card__status"><span class="anser-state-card__dot" aria-hidden="true"><\/span>Handover failed<\/span><h2/);
  assert.match(markup, /<div class="anser-state-card__actions"><button[^>]*>Check the number<\/button><a href="\/app\/calls">See the call<\/a><\/div>/);
  assert.doesNotMatch(markup, /anser-state-card__icon/);
  // An icon on a failed card stands in for the dot.
  assert.match(
    html(h(StateCard, { variant: 'failed', status: 'Not live', icon: h('svg', null), title: 'Off' })),
    /<span class="anser-state-card__glyph" aria-hidden="true"><svg><\/svg><\/span>Not live/,
  );
});

test('StateCard: more than two actions throws; none at all renders no action row', () => {
  const three = [1, 2, 3].map((n) => h(Button, { key: n }, `Action ${n}`));
  assert.throws(() => html(h(StateCard, { variant: 'empty', title: 'No calls yet', actions: three })), /at most two actions/);
  assert.doesNotMatch(html(h(StateCard, { variant: 'empty', title: 'No calls yet' })), /__actions/);
});

test('StateCard: the board\'s cards in every theme, the empty one lifted and the failed one outlined in danger', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-state-card', 'border-radius', v), '20px', name);
    assert.equal(ruleValue(sheet, '.anser-state-card', 'padding', v), '2rem', name);
    assert.equal(ruleValue(sheet, '.anser-state-card--empty', 'background', v), dark ? '#15173A' : '#F5F7FB', name);
    assert.equal(
      ruleValue(sheet, '.anser-state-card--empty', 'box-shadow', v),
      dark ? '0 0 0 1px #2A2C4E' : '0 1px 2px rgba(10, 10, 46, 0.06), 0 8px 24px rgba(10, 10, 46, 0.06)',
      name,
    );
    assert.equal(ruleValue(sheet, '.anser-state-card--failed', 'background', v), dark ? '#0A0A2E' : '#FFFFFF', name);
    assert.equal(ruleValue(sheet, '.anser-state-card--failed', 'box-shadow', v), `inset 0 0 0 1px ${dark ? '#F2704A' : '#B23A1A'}`, name);
    assert.equal(ruleValue(sheet, '.anser-state-card__status', 'color', v), dark ? '#F2704A' : '#B23A1A', name);
    assert.equal(ruleValue(sheet, '.anser-state-card__title', 'font-size', v), '1.3125rem', name);
    assert.equal(ruleValue(sheet, '.anser-state-card__text', 'color', v), dark ? '#A7AEC9' : '#4A4C68', name);
  }
});

// ------------------------------------------------------------- The dock

test('the dock tokens: the Dock board\'s dark bar, a shadow in light and an edge in dark', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(v.get('--a-dock-surface'), dark ? '#06061F' : '#0A0A2E', name);
    assert.equal(
      v.get('--a-dock-shadow'),
      dark ? '0 0 0 1px #2A2C4E, 0 8px 24px rgba(0, 0, 0, 0.40)' : '0 8px 24px rgba(10, 10, 46, 0.24)',
      name,
    );
  }
});
