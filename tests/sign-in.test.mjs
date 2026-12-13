// BO-798: the sign-in boards on Ali's canvas. An ink aside beside a centred
// panel, the two-step code as six boxes, a Show button inside a password
// field, a link on a label's line, and a full-width button.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement, isValidElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { AuthFrame, Button, CodeInput, Icon, Input, Steps } from '../dist/index.js';

const h = createElement;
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

/** Every `<input>` element CodeInput returns, in order, with its props. */
function boxes(props) {
  const group = CodeInput(props);
  assert.ok(isValidElement(group));
  return [group.props.children].flat().map((child) => child.props);
}

/** What `onChange` hears when box `index` reads `typed`. */
function typeInto(value, index, typed) {
  let heard = null;
  const box = boxes({ value, onChange: (next) => (heard = next) })[index];
  box.onChange({ currentTarget: { value: typed, parentElement: null } });
  return heard;
}

test('AuthFrame: the aside carries the logo, the headline, the line under it and the foot; the panel the title, lead, form and footer', () => {
  const page = renderToStaticMarkup(
    h(
      AuthFrame,
      {
        headline: 'Welcome back.',
        sub: 'Your calls, your bookings and your receptionist are waiting inside.',
        foot: 'Anser is a trading name of TheABOOD Ltd, London.',
        back: h('a', { href: '/sign-in' }, 'Back'),
        title: 'Sign in',
        lead: 'Use the email and password for your Anser account.',
        footer: 'Lost your phone?',
      },
      h('form', null, 'fields'),
    ),
  );
  assert.match(page, /^<div class="anser-auth"><aside class="anser-auth__aside"><span class="anser-wordmark anser-auth__logo" role="img" aria-label="Anser">/);
  assert.match(page, /<p class="anser-auth__headline">Welcome back\.<\/p><p class="anser-auth__sub">Your calls, your bookings and your receptionist are waiting inside\.<\/p>/);
  assert.match(page, /<p class="anser-auth__foot">Anser is a trading name of TheABOOD Ltd, London\.<\/p><\/aside><main class="anser-auth__main">/);
  assert.match(page, /<div class="anser-auth__back"><a href="\/sign-in">Back<\/a><\/div><div class="anser-auth__heading"><h1 class="anser-auth__title">Sign in<\/h1><div class="anser-auth__lead">Use the email/);
  assert.match(page, /<form>fields<\/form><hr class="anser-auth__rule"\/><div class="anser-auth__footer">Lost your phone\?<\/div><\/div><\/main><\/div>$/);
  assert.equal(page.match(/<h1/g).length, 1);
});

test('AuthFrame: no back, lead or footer when none is given, and no rule', () => {
  const page = renderToStaticMarkup(h(AuthFrame, { headline: 'Nearly back in.', title: 'Set a new password' }));
  assert.doesNotMatch(page, /anser-auth__back|anser-auth__lead|anser-auth__rule|anser-auth__footer|anser-auth__sub/);
});

test('AuthFrame: a glyph is drawn above the title in its tile, after the back link, hidden from a screen reader', () => {
  const page = renderToStaticMarkup(
    h(AuthFrame, {
      headline: 'One quick check.',
      back: h('a', { href: '/register' }, 'Back'),
      glyph: h(Icon, { name: 'mail', size: 30 }),
      title: 'Check your email',
    }),
  );
  assert.match(
    page,
    /<div class="anser-auth__back"><a href="\/register">Back<\/a><\/div><span class="anser-auth__glyph" aria-hidden="true"><svg class="anser-icon" width="30" height="30" [^>]*data-icon="mail"[^>]*>.*?<\/svg><\/span><div class="anser-auth__heading"><h1 class="anser-auth__title">Check your email<\/h1>/,
  );
  assert.equal(page.match(/anser-auth__glyph/g).length, 1);
});

test('AuthFrame: no glyph draws no tile, the frame exactly as before', () => {
  const props = { headline: 'Welcome back.', back: h('a', { href: '/' }, 'Back'), title: 'Sign in', lead: 'Use your email.' };
  const page = renderToStaticMarkup(h(AuthFrame, props));
  assert.doesNotMatch(page, /anser-auth__glyph/);
  assert.equal(renderToStaticMarkup(h(AuthFrame, { ...props, glyph: null })), page);
  assert.match(page, /<div class="anser-auth__back"><a href="\/">Back<\/a><\/div><div class="anser-auth__heading">/);
});

test('AuthFrame: the glyph tile is 64px on the cards\' radius, the Blue wash with the link colour in light and its dark partners in dark', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-auth__glyph', 'background', v), dark ? '#10203F' : '#E8F5FF', name);
    assert.equal(ruleValue(sheet, '.anser-auth__glyph', 'color', v), dark ? '#4FBDFF' : '#0B6FC4', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-auth__glyph', 'width', v), '64px');
  assert.equal(ruleValue(sheet, '.anser-auth__glyph', 'height', v), '64px');
  assert.equal(ruleValue(sheet, '.anser-auth__glyph', 'border-radius', v), '20px');
  assert.equal(ruleValue(sheet, '.anser-auth__glyph', 'align-self', v), 'flex-start');
});

test('AuthFrame: an ink aside in every theme, ink-raised in dark, Cloud words and Slate-light lines, and always the reversed logo', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-auth__aside', 'background', v), dark ? '#15173A' : '#0A0A2E', name);
    assert.equal(ruleValue(sheet, '.anser-auth__aside', 'color', v), '#F5F7FB', name);
    assert.equal(ruleValue(sheet, '.anser-auth__sub', 'color', v), '#A7AEC9', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-auth__aside', '--anser-logo-on-light', v), 'none');
  assert.equal(ruleValue(sheet, '.anser-auth__aside', '--anser-logo-on-dark', v), 'inline-block');
  assert.equal(ruleValue(sheet, '.anser-auth', 'grid-template-columns', v), '480px minmax(0, 1fr)');
  assert.equal(ruleValue(sheet, '.anser-auth__panel', 'width', v), '420px');
  assert.equal(ruleValue(sheet, '.anser-auth__headline', 'font-size', v), '2.75rem');
  assert.equal(ruleValue(sheet, '.anser-auth__title', 'font-size', v), '2.125rem');
});

test('CodeInput: six boxes in one named group, each named for a screen reader, none of them posted with a form', () => {
  const html = renderToStaticMarkup(h(CodeInput, { value: '418', onChange: () => {} }));
  assert.match(html, /^<div role="group" aria-label="Six-digit code" class="anser-code">/);
  for (let n = 1; n <= 6; n++) assert.match(html, new RegExp(`aria-label="Digit ${n} of 6"`));
  assert.equal(html.match(/<input/g).length, 6);
  assert.doesNotMatch(html, /name=/);
  assert.equal(html.match(/autoComplete="one-time-code"|autocomplete="one-time-code"/gi).length, 1);
  assert.deepEqual(
    boxes({ value: '418', onChange: () => {} }).map((box) => box.value),
    ['4', '1', '8', '', '', ''],
  );
});

test('CodeInput: what is not a digit never shows, and without onChange the boxes are read-only', () => {
  assert.deepEqual(boxes({ value: '4-1 8x' }).map((box) => box.value), ['4', '1', '8', '', '', '']);
  assert.ok(boxes({ value: '' }).every((box) => box.readOnly === true));
  assert.ok(boxes({ value: '', onChange: () => {} }).every((box) => box.readOnly === false));
});

test('CodeInput: a digit sets its box, typing over a box keeps the new digit, Delete closes the gap, and letters are dropped', () => {
  assert.equal(typeInto('418', 3, '3'), '4183');
  assert.equal(typeInto('4183', 1, '17'), '4783');
  assert.equal(typeInto('4183', 1, '71'), '4783');
  assert.equal(typeInto('4183', 1, ''), '483');
  assert.equal(typeInto('418', 3, 'a'), '418');
});

test('CodeInput: a whole code pasted or filled into any box fills every box, and never more than six', () => {
  assert.equal(typeInto('', 0, '418302'), '418302');
  assert.equal(typeInto('41', 4, '418 302'), '418302');
  assert.equal(typeInto('', 0, '41830299'), '418302');
  assert.equal(typeInto('41', 2, '83'), '4183');
});

test('CodeInput: Backspace on an empty box takes the digit before it', () => {
  let heard = null;
  const all = boxes({ value: '418', onChange: (next) => (heard = next) });
  let prevented = false;
  all[3].onKeyDown({ key: 'Backspace', currentTarget: { value: '', parentElement: null }, preventDefault: () => (prevented = true) });
  assert.equal(heard, '41');
  assert.equal(prevented, true);
});

test('CodeInput: invalid draws the boxes in the danger colour; the box is the board\'s 64px at 27px type', () => {
  assert.match(renderToStaticMarkup(h(CodeInput, { invalid: true })), /class="anser-code anser-code--invalid"/);
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    const dark = DARK.has(name);
    assert.equal(ruleValue(sheet, '.anser-code--invalid .anser-code__box', 'box-shadow', v), `inset 0 0 0 1px ${dark ? '#F2704A' : '#B23A1A'}`, name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-code__box', 'height', v), '64px');
  assert.equal(ruleValue(sheet, '.anser-code__box', 'font-size', v), '1.6875rem');
});

test('Input: a link on the label\'s line and a button inside the field, and the same markup as before without them', () => {
  const plain = renderToStaticMarkup(h(Input, { label: 'Email', name: 'email' }));
  assert.equal(plain, '<label class="anser-input"><span class="anser-label anser-input__label">Email</span><input class="anser-input__field" name="email"/></label>');
  const field = renderToStaticMarkup(
    h(Input, {
      label: 'Password',
      name: 'password',
      type: 'password',
      labelEnd: h('a', { href: '/forgot-password' }, 'Forgot your password?'),
      end: h(Button, { variant: 'ghost', type: 'button', 'aria-label': 'Show password' }, 'Show'),
    }),
  );
  assert.match(field, /^<label class="anser-input anser-input--with-end"><span class="anser-input__label-row"><span class="anser-label anser-input__label">Password<\/span><a href="\/forgot-password">Forgot your password\?<\/a><\/span>/);
  assert.match(field, /<span class="anser-input__control"><input class="anser-input__field" name="password" type="password"\/><span class="anser-input__end"><button class="anser-btn anser-btn--ghost anser-btn--md" type="button" aria-label="Show password">Show<\/button><\/span><\/span><\/label>$/);
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-input--with-end .anser-input__field', 'padding-right', v), '72px');
});

test('Button: block is as wide as what holds it', () => {
  assert.match(renderToStaticMarkup(h(Button, { variant: 'primary', block: true }, 'Sign in')), /class="anser-btn anser-btn--primary anser-btn--md anser-btn--block"/);
  assert.doesNotMatch(renderToStaticMarkup(h(Button, { variant: 'primary' }, 'Sign in')), /anser-btn--block/);
  assert.equal(ruleValue(sheet, '.anser-btn--block', 'width', themeVars(sheet, CONTEXTS.light)), '100%');
});

// BO-916: SignUp.dc.html's aside lists three points under its headline.
const POINTS = [
  { title: 'Knows your business from day one', line: 'It reads your website, so it can answer your callers’ questions straight away.' },
  { title: 'Keep your own number', line: 'Your phone passes calls to Anser when you choose: always, when you are busy, or out of hours.' },
  { title: 'No contract', line: 'Pay monthly or yearly, with a 30-day money-back guarantee.' },
];

test('AuthFrame: points are drawn under the headline in order, each a hidden tick beside its title over its line', () => {
  const page = renderToStaticMarkup(
    h(AuthFrame, { headline: 'Every call answered, even when you can’t.', points: POINTS, title: 'Create your account' }),
  );
  const tick =
    '<span class="anser-auth__tick" aria-hidden="true"><svg class="anser-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" focusable="false" data-icon="check" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></span>';
  const items = POINTS.map(
    (p) =>
      `<li class="anser-auth__point">${tick}<span class="anser-auth__point-text"><span class="anser-auth__point-title">${p.title}</span><span class="anser-auth__point-line">${p.line}</span></span></li>`,
  ).join('');
  assert.ok(
    page.includes(`<p class="anser-auth__headline">Every call answered, even when you can’t.</p><ul class="anser-auth__points">${items}</ul></div>`),
    page,
  );
  assert.equal(page.match(/anser-auth__point"/g).length, 3);
  assert.doesNotMatch(page, /anser-auth__sub/);
});

test('AuthFrame: no points, or an empty list, draws the frame exactly as before', () => {
  const props = { headline: 'Welcome back.', sub: 'Your calls are waiting inside.', title: 'Sign in' };
  const page = renderToStaticMarkup(h(AuthFrame, props));
  assert.doesNotMatch(page, /anser-auth__points|anser-auth__tick/);
  assert.equal(renderToStaticMarkup(h(AuthFrame, { ...props, points: [] })), page);
  assert.match(page, /<p class="anser-auth__sub">Your calls are waiting inside\.<\/p><\/div>/);
});

test('AuthFrame: each point\'s tick is a 28px Anser Blue circle with an ink tick in every theme, its title 17px/600 and its line 15px in the aside\'s quiet colour', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const v = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-auth__tick', 'background', v), '#1AA7FE', name);
    assert.equal(ruleValue(sheet, '.anser-auth__tick', 'color', v), '#0A0A2E', name);
    assert.equal(ruleValue(sheet, '.anser-auth__point-line', 'color', v), '#A7AEC9', name);
  }
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-auth__tick', 'width', v), '28px');
  assert.equal(ruleValue(sheet, '.anser-auth__tick', 'height', v), '28px');
  assert.equal(ruleValue(sheet, '.anser-auth__tick', 'border-radius', v), '999px');
  assert.equal(ruleValue(sheet, '.anser-auth__point-title', 'font-size', v), '1.0625rem');
  assert.equal(ruleValue(sheet, '.anser-auth__point-title', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-auth__point-line', 'font-size', v), '0.9375rem');
  assert.equal(ruleValue(sheet, '.anser-auth__points', 'gap', v), '18px');
  assert.equal(ruleValue(sheet, '.anser-auth__points', 'margin', v), '12px 0 0');
  assert.equal(ruleValue(sheet, '.anser-auth__pitch', 'gap', v), '1rem');
});

test('AuthFrame: the frame colours its links but not a link worn as a button, so a button keeps its own words colour', () => {
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-auth a:not(.anser-btn)', 'color', v), '#0B6FC4');
  assert.throws(() => ruleValue(sheet, '.anser-auth a', 'color', v), /declares no color/);
  const css = readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /\.anser-auth a\s*\{/);
});

// BO-917: SignUp.dc.html draws SignUpSteps across the panel, above the form.
test('AuthFrame: steps are drawn first in the panel, before the back link, the glyph and the title', () => {
  const steps = h(Steps, { label: 'Sign-up steps', steps: ['Your details', 'Your plan', 'Payment', 'Ready'], current: 1 });
  const page = renderToStaticMarkup(
    h(AuthFrame, {
      headline: 'One quick check.',
      steps,
      back: h('a', { href: '/register' }, 'Back'),
      glyph: h(Icon, { name: 'mail', size: 30 }),
      title: 'Check your email',
    }),
  );
  assert.ok(
    page.includes(`<div class="anser-auth__panel"><div class="anser-auth__steps">${renderToStaticMarkup(steps)}</div><div class="anser-auth__back">`),
    page,
  );
  assert.ok(page.indexOf('anser-auth__steps') < page.indexOf('anser-auth__glyph'));
  assert.ok(page.indexOf('anser-auth__glyph') < page.indexOf('anser-auth__title'));
  assert.equal(page.match(/anser-auth__steps/g).length, 1);
});

test('AuthFrame: no steps draws the frame exactly as before', () => {
  const props = { headline: 'Welcome back.', back: h('a', { href: '/' }, 'Back'), title: 'Sign in' };
  const page = renderToStaticMarkup(h(AuthFrame, props));
  assert.doesNotMatch(page, /anser-auth__steps/);
  assert.equal(renderToStaticMarkup(h(AuthFrame, { ...props, steps: null })), page);
  assert.match(page, /<div class="anser-auth__panel"><div class="anser-auth__back">/);
});

test('AuthFrame: the steps slot spans the panel and lets what it holds shrink with it', () => {
  const v = themeVars(sheet, CONTEXTS.light);
  assert.equal(ruleValue(sheet, '.anser-auth__steps', 'align-self', v), 'stretch');
  assert.equal(ruleValue(sheet, '.anser-auth__steps', 'min-width', v), '0');
  assert.equal(ruleValue(sheet, '.anser-auth__steps > *', 'width', v), '100%');
  assert.equal(ruleValue(sheet, '.anser-auth__steps > *', 'min-width', v), '0');
});
