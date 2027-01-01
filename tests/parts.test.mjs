// BO-784: the controls on Ali's canvas Parts board. Each new prop and each
// new component has a test here, and the stylesheet rules the board makes
// (44px presses, no outline on a label, no uppercase, no hex) are read
// from the built sheet rather than trusted.

import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import {
  Badge,
  Button,
  Card,
  FilterChip,
  FilterChipGroup,
  OptionCard,
  OptionCardGroup,
  Switch,
} from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheetText = readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8');
const sheet = parseCss(sheetText);
const srcDir = fileURLToPath(new URL('../src/', import.meta.url));

const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'light provider under an OS-dark root': { osDark: true, providerTheme: 'light' },
  'OS dark, nothing stamped': { osDark: true },
  'nothing stamped, OS light': {},
};
const DARK = new Set(['dark', 'dark provider under a light root', 'OS dark, nothing stamped']);

function cssFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? cssFiles(join(dir, e.name)) : e.name.endsWith('.css') ? [join(dir, e.name)] : [],
  );
}
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

// --- colour arithmetic, enough for WCAG contrast on the token values ---
const rgb = (hex) => {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  assert.ok(m, `not a 6-digit hex: ${hex}`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const over = (value, surface) => {
  const m = /^color-mix\(in srgb, (#[0-9a-f]{6}) (\d+)%, transparent\)$/i.exec(value.trim());
  if (!m) return rgb(value);
  const p = Number(m[2]) / 100;
  const fg = rgb(m[1]);
  const bg = rgb(surface);
  return fg.map((c, i) => c * p + bg[i] * (1 - p));
};
const lum = (c) =>
  c
    .map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    })
    .reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// ------------------------------------------------------------- Button

test('Button: every variant renders its class, and neutral is the default', () => {
  for (const v of ['primary', 'neutral', 'ghost', 'danger', 'danger-solid']) {
    assert.match(html(h(Button, { variant: v }, 'Save changes')), new RegExp(`anser-btn--${v}\\b`));
  }
  assert.match(html(h(Button, null, 'Cancel')), /anser-btn--neutral/);
});

test('Button: danger-solid with no words throws, and with words renders', () => {
  assert.throws(() => html(h(Button, { variant: 'danger-solid' })), /danger-solid button needs words/);
  assert.throws(() => html(h(Button, { variant: 'danger-solid' }, '  ')), /needs words/);
  assert.throws(
    () => html(h(Button, { variant: 'danger-solid', icon: h('span', null, 'x'), 'aria-label': 'Delete' })),
    /needs words/,
  );
  assert.match(html(h(Button, { variant: 'danger-solid' }, 'Yes, delete it')), /Yes, delete it/);
});

test('Button: an icon-only button needs an aria-label, and is a square, 44px under a finger', () => {
  const icon = h('span', null, '✕');
  assert.throws(() => html(h(Button, { icon })), /icon-only button needs an aria-label/);
  assert.throws(() => html(h(Button, { icon, 'aria-label': ' ' })), /aria-label/);
  const named = html(h(Button, { icon, 'aria-label': 'Close the drawer' }));
  assert.match(named, /aria-label="Close the drawer"/);
  assert.match(named, /anser-btn--icon-only/);
  assert.match(html(h(Button, { icon, 'aria-labelledby': 'drawer-title' })), /anser-btn--icon-only/);
  assert.doesNotMatch(html(h(Button, { icon }, 'Read the website again')), /icon-only/);
  assert.equal(ruleValue(sheet, '.anser-btn--icon-only', 'width', new Map()), '40px');
  assert.match(sheetText, /@media \(pointer: coarse\) \{\s*\.anser-btn \{\s*min-height: 44px;\s*\}\s*\.anser-btn--icon-only \{\s*width: 44px;/);
});

test('Button: both sizes are 40px tall on 9px corners in Medium, md at 14.5px and sm at 13px', () => {
  const vars = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-btn', 'min-height', vars), '40px');
  assert.equal(ruleValue(sheet, '.anser-btn', 'border-radius', vars), '9px');
  assert.equal(ruleValue(sheet, '.anser-btn', 'font-weight', vars), '500');
  assert.equal(ruleValue(sheet, '.anser-btn', 'font-size', vars), '0.90625rem');
  assert.equal(ruleValue(sheet, '.anser-btn--sm', 'font-size', vars), '0.8125rem');
  assert.throws(() => ruleValue(sheet, '.anser-btn--sm', 'min-height', vars), /declares no min-height/);
  assert.throws(() => ruleValue(sheet, '.anser-btn--sm', 'height', vars), /declares no height/);
});

test('Button: words that wrap keep 8px above and below them, and one line stays 40px', () => {
  const vars = themeVars(sheet, CONTEXTS.light);
  for (const size of ['.anser-btn', '.anser-btn--sm']) assert.match(ruleValue(sheet, size, 'padding', vars), /^8px /);
  // One line of the larger size, 14.5px at 1.2, and its 16px is under 40px.
  assert.ok(14.5 * 1.2 + 16 < 40);
});

test('Button: the second choice has a hairline edge, and danger is red in words and line', () => {
  const light = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-btn--neutral', 'box-shadow', light), 'inset 0 0 0 1px #E4E8F0');
  assert.equal(ruleValue(sheet, '.anser-btn--danger', 'color', light), '#B23A1A');
  assert.equal(ruleValue(sheet, '.anser-btn--danger-solid', 'background', light), '#B23A1A');
  assert.equal(ruleValue(sheet, '.anser-btn--danger-solid', 'color', light), '#FFFFFF');
  const dark = themeVars(sheet, CONTEXTS.dark);
  assert.equal(ruleValue(sheet, '.anser-btn--danger-solid', 'color', dark), '#0A0A2E');
});

test('Button: ink is dark Ink with white words, and turns over in dark so it still reads', () => {
  assert.match(html(h(Button, { variant: 'ink' }, 'Add a closure')), /class="anser-btn anser-btn--ink/);
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const bg = ruleValue(sheet, '.anser-btn--ink', 'background', v);
    const words = ruleValue(sheet, '.anser-btn--ink', 'color', v);
    assert.ok(contrast(rgb(words), rgb(bg)) >= 15, name);
    assert.ok(contrast(rgb(bg), rgb(v.get('--a-surface'))) >= 15, name);
  }
  const light = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-btn--ink', 'background', light), '#0A0A2E');
  assert.equal(ruleValue(sheet, '.anser-btn--ink', 'color', light), '#FFFFFF');
});

// --------------------------------------------------------------- Card

test('Card: tone sets the card, outline by default', () => {
  assert.match(html(h(Card, { title: 'Your hours' })), /anser-card--outline/);
  for (const tone of ['outline', 'grey', 'blue']) {
    assert.match(html(h(Card, { tone, title: 'This month' })), new RegExp(`anser-card--${tone}\\b`));
  }
  const light = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-card--outline', 'background', light), '#FFFFFF');
  assert.equal(ruleValue(sheet, '.anser-card--grey', 'background', light), '#F6F8FB');
  assert.equal(ruleValue(sheet, '.anser-card--blue', 'background', light), '#EAF6FF');
});

test('Card: the page card by default, its markup byte for byte as before BO-992', () => {
  assert.equal(
    html(h(Card, { title: 'Your hours', note: 'Monday to Friday', actions: h('span', null, 'Edit') }, 'Body')),
    '<div class="anser-card anser-card--outline anser-card--padded"><div class="anser-card__head"><div class="anser-card__heading"><div class="anser-card__title">Your hours</div><div class="anser-card__note">Monday to Friday</div></div><div class="anser-card__actions"><span>Edit</span></div></div>Body</div>',
  );
  assert.equal(html(h(Card, { size: 'page', title: 'Your hours' })), html(h(Card, { title: 'Your hours' })));
  assert.equal(html(h(Card, { padded: false, tone: 'grey' })), '<div class="anser-card anser-card--grey"></div>');
});

test('Card: a small card adds the one class, and only when asked', () => {
  assert.equal(
    html(h(Card, { size: 'small', title: 'Call details' })),
    '<div class="anser-card anser-card--outline anser-card--padded anser-card--small"><div class="anser-card__head"><div class="anser-card__heading"><div class="anser-card__title">Call details</div></div></div></div>',
  );
  assert.equal(
    html(h(Card, { size: 'small', padded: false, className: 'x' })),
    '<div class="anser-card anser-card--outline anser-card--small x"></div>',
  );
  assert.doesNotMatch(html(h(Card, { title: 'Your hours' })), /anser-card--small/);
});

test('Card: 24px of padding under a 16.5px title, 20px on the small card, and a Blue 100 edge on the blue one', () => {
  const light = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-card--padded', 'padding', light), '24px');
  assert.equal(ruleValue(sheet, '.anser-card__title', 'font-size', light), '1.03125rem');
  assert.equal(ruleValue(sheet, '.anser-card--padded.anser-card--small', 'padding', light), '20px');
  assert.equal(ruleValue(sheet, '.anser-card', 'border-radius', light), '14px');
  assert.equal(ruleValue(sheet, '.anser-card--blue', 'box-shadow', light), 'inset 0 0 0 1px #CFE9FC');
  assert.equal(ruleValue(sheet, '.anser-card__head', 'margin-bottom', light), '14px');
  assert.equal(ruleValue(sheet, '.anser-card__note', 'font-size', light), '0.8125rem');
});

// -------------------------------------------------------------- Badge

test('Badge: the board tones render, quiet by default, and the old names alias them', () => {
  for (const tone of ['booked', 'answered', 'missed', 'quiet', 'needs-you']) {
    assert.match(html(h(Badge, { tone }, 'Booked')), new RegExp(`anser-badge--${tone}\\b`));
  }
  assert.match(html(h(Badge, null, 'Handed over')), /anser-badge--quiet/);
  const aliases = { neutral: 'quiet', steel: 'quiet', green: 'booked', red: 'missed', amber: 'answered', navy: 'needs-you' };
  for (const [old, now] of Object.entries(aliases)) {
    assert.match(html(h(Badge, { tone: old }, 'x')), new RegExp(`anser-badge--${now}\\b`));
  }
  assert.match(html(h(Badge, { tone: 'booked', dot: true }, 'Booked')), /anser-badge__dot/);
});

test('Badge: size="sm" adds the compact class, and the default adds none', () => {
  assert.match(html(h(Badge, { tone: 'needs-you', size: 'sm' }, 'Needs you')), /class="anser-badge anser-badge--needs-you anser-badge--sm"/);
  assert.equal(html(h(Badge, { tone: 'needs-you' }, 'Needs you')), '<span class="anser-badge anser-badge--needs-you">Needs you</span>');
  assert.equal(html(h(Badge, { tone: 'needs-you', size: 'md' }, 'Needs you')), '<span class="anser-badge anser-badge--needs-you">Needs you</span>');
});

test('Badge: the default is the Parts board\'s 28px pill at 0 12px, and sm the Knowledge board\'s 2px 10px with no fixed height', () => {
  const v = new Map();
  assert.equal(ruleValue(sheet, '.anser-badge', 'height', v), '28px');
  assert.equal(ruleValue(sheet, '.anser-badge', 'padding', v), '0 12px');
  assert.equal(ruleValue(sheet, '.anser-badge--sm', 'padding', v), '2px 10px');
  assert.equal(ruleValue(sheet, '.anser-badge--sm', 'height', v), 'auto');
  // The same type at either size: sm declares no font, radius or colour of its own.
  const sm = sheet.filter((r) => r.selectors.includes('.anser-badge--sm'));
  assert.equal(sm.length, 1);
  assert.deepEqual(sm[0].decls.map(([p]) => p).sort(), ['height', 'padding']);
});

test('Badge: a label is never outlined', () => {
  const rules = sheet.filter((r) => r.selectors.some((s) => s.startsWith('.anser-badge')));
  assert.ok(rules.length >= 6);
  for (const r of rules) {
    for (const [p] of r.decls) assert.ok(!/^(border(-(top|right|bottom|left))?(-(width|style|color))?|box-shadow|outline(-\w+)?)$/.test(p), `${r.selectors} declares ${p}`);
  }
});

test('Badge: every status text holds 4.5:1 on its wash, on every surface, in every theme, but for the two the brand sets', () => {
  // The guidelines set white on Anser Blue for short labels (2.6:1, page 7)
  // and Blue deep on Blue 50 for pills (3.5:1). Ours never fall below theirs.
  const floor = { '--a-text-on-accent': 2.6, '--a-text-link': 3.5 };
  const pairs = [
    ['--a-status-booked-text', '--a-status-booked-wash'],
    ['--a-status-missed-text', '--a-status-missed-wash'],
    ['--a-text-link', '--a-accent-wash'],
    ['--a-text-secondary', '--a-surface-raised'],
    ['--a-text-on-accent', '--a-accent'],
  ];
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const vars = themeVars(sheet, ctx);
    for (const surface of ['--a-surface', '--a-surface-raised', '--a-accent-wash']) {
      const bg = vars.get(surface);
      for (const [text, wash] of pairs) {
        const fill = over(vars.get(wash), bg);
        const ratio = contrast(rgb(vars.get(text)), fill);
        assert.ok(ratio >= (floor[text] ?? 4.5), `${text} on ${wash} over ${surface} is ${ratio.toFixed(2)}:1 (${name})`);
      }
    }
  }
});

// ------------------------------------------------------------- Switch

test('Switch: locked renders the lock and the words, never a switch', () => {
  const locked = html(h(Switch, { locked: true, label: 'Say it is an AI receptionist when asked' }));
  assert.doesNotMatch(locked, /role="switch"/);
  assert.doesNotMatch(locked, /<button/);
  assert.match(locked, /<svg[^>]*aria-hidden="true"/);
  assert.match(locked, /Always on/);
  assert.match(locked, /Say it is an AI receptionist when asked/);
  assert.match(html(h(Switch, { locked: true, lockedLabel: 'Always off' })), /Always off/);
  assert.match(html(h(Switch, { locked: true, 'aria-label': 'Record calls' })), /role="group" aria-label="Record calls"/);
  const open = html(h(Switch, { label: 'Record calls' }));
  assert.match(open, /<button[^>]*role="switch"[^>]*aria-checked="false"/);
  assert.doesNotMatch(open, /Always on/);
});

test('Switch: a 48 by 28 track in a 44px press; on is blue with an white knob', () => {
  const light = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-switch', 'min-height', light), '44px');
  assert.equal(ruleValue(sheet, '.anser-switch__track', 'width', light), '48px');
  assert.equal(ruleValue(sheet, '.anser-switch__track', 'height', light), '28px');
  assert.equal(ruleValue(sheet, '.anser-switch--on .anser-switch__track', 'background', light), '#1AA7FE');
  assert.equal(ruleValue(sheet, '.anser-switch--on .anser-switch__knob', 'background', light), '#FFFFFF');
  assert.equal(ruleValue(sheet, '.anser-switch__knob', 'background', light), '#868BA3');
});

// --------------------------------------------------------- FilterChip

test('FilterChip: aria-pressed, the label and the count, and never a submit', () => {
  const on = html(h(FilterChip, { label: 'All', count: 38, pressed: true }));
  assert.match(on, /<button type="button" aria-pressed="true"/);
  assert.match(on, /anser-filter-chip--on/);
  assert.match(on, />All<span class="anser-filter-chip__count">38<\/span>/);
  const off = html(h(FilterChip, { label: 'Booked' }));
  assert.match(off, /aria-pressed="false"/);
  assert.doesNotMatch(off, /__count/);
  const group = html(h(FilterChipGroup, { label: 'Show calls' }, h(FilterChip, { label: 'All' })));
  assert.match(group, /<div role="group" aria-label="Show calls" class="anser-filter-chips"/);
  assert.equal(ruleValue(sheet, '.anser-filter-chip', 'min-height', new Map()), '44px');
});

// --------------------------------------------------------- OptionCard

test('OptionCard: a radio with a ring, the dot only when chosen', () => {
  const on = html(h(OptionCard, { label: 'After no answer', checked: true }));
  assert.match(on, /<button type="button" role="radio" aria-checked="true"/);
  assert.match(on, /anser-option-card__dot/);
  const off = html(h(OptionCard, { label: 'Every call', note: 'Your phone never rings first.' }));
  assert.match(off, /aria-checked="false"/);
  assert.doesNotMatch(off, /__dot/);
  assert.match(off, /Your phone never rings first\./);
});

test('OptionCardGroup: one tab stop on the chosen card, a hidden input for the form, columns', () => {
  const options = [
    { label: 'After no answer', value: 'no-answer' },
    { label: 'Every call', value: 'every-call' },
    { label: 'Out of hours', value: 'out-of-hours' },
  ];
  const chosen = html(h(OptionCardGroup, { label: 'When Anser answers', options, defaultValue: 'every-call', name: 'answer_when', columns: 3 }));
  assert.match(chosen, /role="radiogroup" aria-label="When Anser answers"/);
  assert.match(chosen, /grid-template-columns:repeat\(3, minmax\(0, 1fr\)\)/);
  const tabs = [...chosen.matchAll(/aria-checked="(true|false)"[^>]*tabindex="(-?\d)"/g)].map((m) => [m[1], m[2]]);
  assert.deepEqual(tabs, [['false', '-1'], ['true', '0'], ['false', '-1']]);
  assert.match(chosen, /<input type="hidden" name="answer_when" value="every-call"/);
  // Nothing chosen: the first card is the tab stop, and the form posts nothing.
  const none = html(h(OptionCardGroup, { label: 'When Anser answers', options, name: 'answer_when' }));
  const first = [...none.matchAll(/tabindex="(-?\d)"/g)].map((m) => m[1]);
  assert.deepEqual(first, ['0', '-1', '-1']);
  assert.match(none, /name="answer_when" value=""/);
  // A controlled value wins over defaultValue.
  const controlled = html(h(OptionCardGroup, { label: 'x', options, value: 'out-of-hours', defaultValue: 'no-answer' }));
  assert.match(controlled, /aria-checked="true"[^>]*>.*Out of hours/);
});

// BO-918, BO-922: the AdminCustomerNew board's plan tile. The figures are an
// example, a heating firm's own cover plans, never Anser's.
test('OptionCard: a priced card draws the label and the ring in one row, then the price, then each line its own line', () => {
  const card = html(
    h(OptionCard, { label: 'Boiler', price: '£14 a month', lines: ['One boiler service a year', 'Breakdown visits', 'Parts and labour'] }),
  );
  assert.equal(
    card,
    '<button type="button" role="radio" aria-checked="false" class="anser-option-card anser-option-card--priced">' +
      '<span class="anser-option-card__head"><span class="anser-option-card__label">Boiler</span><span class="anser-option-card__ring" aria-hidden="true"></span></span>' +
      '<span class="anser-option-card__price">£14 a month</span>' +
      '<span class="anser-option-card__lines"><span class="anser-option-card__line">One boiler service a year</span><span class="anser-option-card__line">Breakdown visits</span><span class="anser-option-card__line">Parts and labour</span></span>' +
      '</button>',
  );
  assert.doesNotMatch(card, /__note|__text/);
  // Chosen, the dot sits in the ring at the row's far end.
  const on = html(h(OptionCard, { label: 'Boiler', price: '£14 a month', checked: true }));
  assert.match(on, /class="anser-option-card anser-option-card--priced anser-option-card--on"/);
  assert.match(on, /<span class="anser-option-card__head"><span class="anser-option-card__label">Boiler<\/span><span class="anser-option-card__ring" aria-hidden="true"><span class="anser-option-card__dot"><\/span><\/span><\/span><span class="anser-option-card__price">/);
});

test('OptionCard: with no price the card draws byte for byte as before, the ring first, note and lines included', () => {
  // The markup ea3da1e (BO-919's head) rendered for these props.
  assert.equal(
    html(h(OptionCard, { label: 'Every call', note: 'Your phone never rings first.' })),
    '<button type="button" role="radio" aria-checked="false" class="anser-option-card"><span class="anser-option-card__ring" aria-hidden="true"></span><span class="anser-option-card__text"><span class="anser-option-card__label">Every call</span><span class="anser-option-card__note">Your phone never rings first.</span></span></button>',
  );
  assert.equal(
    html(h(OptionCard, { label: 'After no answer', checked: true, lines: ['First', 'Second'] })),
    '<button type="button" role="radio" aria-checked="true" class="anser-option-card anser-option-card--on"><span class="anser-option-card__ring" aria-hidden="true"><span class="anser-option-card__dot"></span></span><span class="anser-option-card__text"><span class="anser-option-card__label">After no answer</span><span class="anser-option-card__lines"><span class="anser-option-card__line">First</span><span class="anser-option-card__line">Second</span></span></span></button>',
  );
  const props = { label: 'Every call', note: 'Your phone never rings first.' };
  assert.equal(html(h(OptionCard, { ...props, lines: [] })), html(h(OptionCard, props)));
});

test('OptionCardGroup: passes each option\'s price and lines to its card, and a priced group is marked for its 12px gap', () => {
  const group = html(
    h(OptionCardGroup, {
      label: 'Cover they chose',
      options: [
        { label: 'Basic', value: 'basic', price: '£8 a month', lines: ['Phone help'] },
        { label: 'Callout', value: 'callout' },
      ],
    }),
  );
  assert.match(group, /class="anser-option-cards anser-option-cards--priced"/);
  assert.match(group, /Basic<\/span><span class="anser-option-card__ring" aria-hidden="true"><\/span><\/span><span class="anser-option-card__price">£8 a month<\/span><span class="anser-option-card__lines"><span class="anser-option-card__line">Phone help<\/span><\/span>/);
  assert.equal(group.match(/__price/g).length, 1);
  const plain = html(h(OptionCardGroup, { label: 'When', options: [{ label: 'A', value: 'a' }] }));
  assert.match(plain, /class="anser-option-cards"/);
  assert.doesNotMatch(plain, /--priced/);
});

test('OptionCard: a priced card is a column 8px apart in 16px padding, the label row 16px with the ring at its far end from the top, and priced cards 12px apart', () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-option-card--priced', 'flex-direction', v), 'column');
  assert.equal(ruleValue(sheet, '.anser-option-card--priced', 'gap', v), '8px');
  assert.equal(ruleValue(sheet, '.anser-option-card--priced', 'padding', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-option-card__head', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-option-card__head', 'justify-content', v), 'space-between');
  assert.equal(ruleValue(sheet, '.anser-option-card__head', 'align-items', v), 'flex-start');
  assert.equal(ruleValue(sheet, '.anser-option-card__head', 'font-size', v), '1rem');
  assert.equal(ruleValue(sheet, '.anser-option-cards--priced', 'gap', v), '12px');
  // The unpriced card keeps its row.
  assert.equal(ruleValue(sheet, '.anser-option-card', 'align-items', v), 'center');
  assert.equal(ruleValue(sheet, '.anser-option-cards', 'gap', v), '8px');
});

test('OptionCard: the price is 14.5px/600, the lines 13px at line height 1.5 in the secondary words colour, in every theme', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    assert.equal(
      ruleValue(sheet, '.anser-option-card__lines', 'color', v),
      ruleValue(sheet, '.anser-option-card__note', 'color', v),
      name,
    );
  }
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-option-card__price', 'font-size', v), '0.90625rem');
  assert.equal(ruleValue(sheet, '.anser-option-card__price', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-option-card__lines', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-option-card__lines', 'line-height', v), '1.5');
  assert.equal(ruleValue(sheet, '.anser-option-card__lines', 'flex-direction', v), 'column');
});

// ------------------------------------------------------------- Tokens

test('the Parts board tokens resolve in every theme, light and dark values as drawn', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(v.get('--a-control-line'), dark ? '#6B6F96' : '#868BA3', name);
    assert.equal(v.get('--a-chosen-line'), dark ? '#1AA7FE' : '#0E86DA', name);
    assert.equal(v.get('--a-danger'), dark ? '#F2704A' : '#B23A1A', name);
    assert.equal(v.get('--a-status-booked-text'), dark ? '#2BC08F' : '#0A6E4F', name);
    assert.equal(v.get('--a-status-missed-text'), dark ? '#F2704A' : '#B23A1A', name);
    assert.equal(v.get('--anser-radius-bar'), '14px', name);
    // A control's edge holds 3:1 against the page.
    const edge = contrast(rgb(v.get('--a-control-line')), rgb(v.get('--a-surface')));
    assert.ok(edge >= 3, `control line is ${edge.toFixed(2)}:1 on the surface (${name})`);
  }
});

// ------------------------------------------------- Stylesheet rules

test('no stylesheet sets a label in capitals', () => {
  const files = cssFiles(srcDir);
  assert.ok(files.length >= 20, `expected every stylesheet, found ${files.length}`);
  for (const f of files) assert.doesNotMatch(stripComments(readFileSync(f, 'utf8')), /text-transform\s*:\s*uppercase/i, f);
  assert.doesNotMatch(stripComments(sheetText), /text-transform\s*:\s*uppercase/i, 'dist/anser.css');
});

test('no component stylesheet carries a hex literal or a palette name', () => {
  for (const f of cssFiles(join(srcDir, 'components'))) {
    const css = stripComments(readFileSync(f, 'utf8'));
    assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/, f);
    assert.doesNotMatch(css, /--anser-(ink|blue|paper|cloud|slate|mist|booked|missed)\b/, f);
  }
});
