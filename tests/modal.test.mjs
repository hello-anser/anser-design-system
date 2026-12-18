// BO-980: the design system's Modal is the canvas's dialog
// (`NumberModals.dc.html` line 141, `VoiceLibrary.dc.html` lines 19 to 24):
// 32px of padding, 20px between its parts, a 27px title, an optional
// sentence under it, and a 44px Close button when it can be closed.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { Button, Modal } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const sheet = parseCss(readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8'));
const CONTEXTS = {
  light: { rootTheme: 'light', providerTheme: 'light' },
  dark: { rootTheme: 'dark', providerTheme: 'dark' },
  'dark provider under a light root': { rootTheme: 'light', providerTheme: 'dark' },
  'OS dark, nothing stamped': { osDark: true },
};

/** Every element in a rendered tree, depth first, so a test can press a button without a DOM. */
function* elements(node) {
  if (node == null || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const child of node) yield* elements(child);
    return;
  }
  yield node;
  yield* elements(node.props?.children);
}

test('Modal: nothing while closed', () => {
  assert.equal(html(h(Modal, { open: false, title: 'Add a closure', onClose() {} }, 'fields')), '');
});

test('Modal: with onClose the head draws a Close button, named "Close", that calls onClose', () => {
  const markup = html(h(Modal, { open: true, title: 'Delete this call?', onClose() {} }, 'Body'));
  assert.match(
    markup,
    /<div class="anser-modal__head"><div class="anser-modal__words"><h2 class="anser-modal__title">Delete this call\?<\/h2><\/div><button type="button" class="anser-modal__close" aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24"[^>]*aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"><\/path><\/svg><\/button><\/div><div class="anser-modal__body">Body<\/div>/,
  );
  assert.equal((markup.match(/anser-modal__close/g) ?? []).length, 1);
  let closed = 0;
  const tree = Modal({ open: true, title: 'Delete this call?', onClose: () => (closed += 1) });
  const button = [...elements(tree)].find((el) => el.props?.className === 'anser-modal__close');
  assert.ok(button, 'the Close button');
  button.props.onClick();
  assert.equal(closed, 1);
  // The words are the caller's when it names them.
  assert.match(html(h(Modal, { open: true, title: 'Choose a voice', onClose() {}, closeLabel: 'Close the voice library' })), /aria-label="Close the voice library"/);
});

test('Modal: without onClose no Close button is drawn (a dialog drawn on the server, say)', () => {
  const markup = html(h(Modal, { open: true, title: 'Remove this person?', footer: h(Button, { variant: 'danger' }, 'Remove') }, 'Body'));
  assert.ok(!markup.includes('anser-modal__close'));
  assert.match(markup, /<div class="anser-modal__head"><div class="anser-modal__words"><h2 class="anser-modal__title">Remove this person\?<\/h2><\/div><\/div>/);
  // No title, no lede and no onClose: no head at all, the body first.
  assert.match(html(h(Modal, { open: true }, 'Only a body')), /aria-modal="true" class="anser-modal__dialog" style="width:520px" tabindex="-1"><div class="anser-modal__body">Only a body<\/div><\/div>/);
});

test('Modal: the lede is drawn under the title, inside the head, and only when given', () => {
  const markup = html(h(Modal, { open: true, title: 'Choose a voice', lede: '256 voices. Press play.', onClose() {} }));
  assert.match(
    markup,
    /<div class="anser-modal__head anser-modal__head--lede"><div class="anser-modal__words"><h2 class="anser-modal__title">Choose a voice<\/h2><p class="anser-modal__lede">256 voices\. Press play\.<\/p><\/div><button/,
  );
  assert.ok(!html(h(Modal, { open: true, title: 'Choose a voice' })).includes('anser-modal__lede'));
});

test('Modal: a labelled dialog, 520 wide by default, the width the caller’s, the footer after the body', () => {
  const markup = html(h(Modal, { open: true, title: 'Add a closure', footer: h(Button, null, 'Save') }, 'fields'));
  assert.match(markup, /^<div class="anser-modal"><div class="anser-modal__scrim"><\/div><div role="dialog" aria-modal="true" aria-label="Add a closure" class="anser-modal__dialog" style="width:520px" tabindex="-1">/);
  assert.match(markup, /<div class="anser-modal__body">fields<\/div><div class="anser-modal__footer"><button/);
  assert.match(html(h(Modal, { open: true, width: 760 })), /style="width:760px"/);
});

test("Modal: the canvas's measures, read from the built sheet against NumberModals.dc.html", () => {
  const v = themeVars(sheet, {});
  // modal: 'width: 520px; padding: 32px; display: flex; flex-direction: column; gap: 20px; border-radius: 20px'
  assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'padding', v), '32px');
  assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'flex-direction', v), 'column');
  assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'gap', v), '20px');
  assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'box-sizing', v), 'border-box');
  // head: 'display: flex; align-items: center; justify-content: space-between; gap: 16px'
  assert.equal(ruleValue(sheet, '.anser-modal__head', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-modal__head', 'align-items', v), 'center');
  assert.equal(ruleValue(sheet, '.anser-modal__head', 'justify-content', v), 'space-between');
  assert.equal(ruleValue(sheet, '.anser-modal__head', 'gap', v), '16px');
  assert.equal(ruleValue(sheet, '.anser-modal__head--lede', 'align-items', v), 'flex-start');
  // title: 'margin: 0; font-size: 27px; line-height: 1.2; font-weight: 600; letter-spacing: -0.02em'
  assert.equal(ruleValue(sheet, '.anser-modal__title', 'margin', v), '0');
  assert.equal(ruleValue(sheet, '.anser-modal__title', 'font-size', v), '1.6875rem');
  assert.equal(ruleValue(sheet, '.anser-modal__title', 'line-height', v), '1.2');
  assert.equal(ruleValue(sheet, '.anser-modal__title', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-modal__title', 'letter-spacing', v), '-0.02em');
  // VoiceLibrary: the words 6px apart, the lede 15px in the secondary colour.
  assert.equal(ruleValue(sheet, '.anser-modal__words', 'gap', v), '6px');
  assert.equal(ruleValue(sheet, '.anser-modal__lede', 'margin', v), '0');
  assert.equal(ruleValue(sheet, '.anser-modal__lede', 'font-size', v), '0.9375rem');
  // close: 'flex-shrink: 0; width: 44px; height: 44px; border-radius: 12px'
  assert.equal(ruleValue(sheet, '.anser-modal__close', 'width', v), '44px');
  assert.equal(ruleValue(sheet, '.anser-modal__close', 'height', v), '44px');
  assert.equal(ruleValue(sheet, '.anser-modal__close', 'flex-shrink', v), '0');
  assert.equal(ruleValue(sheet, '.anser-modal__close', 'border-radius', v), '12px');
  // The body at 15px; foot: 'display: flex; justify-content: flex-end; gap: 12px; padding-top: 4px'
  assert.equal(ruleValue(sheet, '.anser-modal__body', 'font-size', v), '0.9375rem');
  assert.equal(ruleValue(sheet, '.anser-modal__footer', 'justify-content', v), 'flex-end');
  assert.equal(ruleValue(sheet, '.anser-modal__footer', 'gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-modal__footer', 'padding-top', v), '4px');
});

test('Modal: the title, the lede and the Close button take their colours from tokens, in every theme', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-modal__title', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-modal__lede', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-modal__close', 'color', t), t.get('--a-text'), name);
  }
  const own = readFileSync(new URL('../src/components/Modal/modal.css', import.meta.url), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(own), 'no hex in the dialog');
});

// BO-983: every dialog is NumberModals.dc.html's panel (line 141): no border,
// 20px corners, white with `0 8px 24px rgba(10,10,46,0.16)`, its body words
// at 15px in Slate (line 24). No board draws a dark dialog, so dark takes
// the save bar's pairing: ink-raised with a Mist-dark edge.
test("Modal: the board's surface, from the dialog tokens, in every theme, and no June alias left", () => {
  // Expected values from the tokens' own primitives, so no colour is written here twice.
  const expected = (t, dark) =>
    dark
      ? { surface: t.get('--anser-ink-raised'), shadow: `0 0 0 1px ${t.get('--anser-mist-dark')}, 0 8px 24px rgba(0, 0, 0, 0.40)` }
      : { surface: t.get('--anser-paper'), shadow: '0 8px 24px rgba(10, 10, 46, 0.16)' };
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'background', t), t.get('--a-dialog-surface'), name);
    assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'box-shadow', t), t.get('--a-dialog-shadow'), name);
    const want = expected(t, name !== 'light');
    assert.ok(want.surface && !want.shadow.includes('undefined'), name);
    assert.equal(t.get('--a-dialog-surface'), want.surface, name);
    assert.equal(t.get('--a-dialog-shadow'), want.shadow, name);
    assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'border', t), '0', name);
    assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'border-radius', t), '20px', name);
    assert.equal(ruleValue(sheet, '.anser-modal__dialog', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-modal__body', 'color', t), t.get('--a-text-secondary'), name);
  }
  const light = themeVars(sheet, CONTEXTS.light);
  assert.equal(light.get('--a-text-secondary'), light.get('--anser-slate'), "line 24's colour is Slate");
  const own = readFileSync(new URL('../src/components/Modal/modal.css', import.meta.url), 'utf8');
  for (const alias of ['--anser-panel', '--anser-line', '--anser-muted', '--anser-navy', '--anser-text)']) {
    assert.ok(!own.includes(alias), `modal.css names no ${alias}`);
  }
});
