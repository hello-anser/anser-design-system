// BO-982: an open Modal holds the keyboard and the page. The logic is pure
// functions the component uses against the document; these cases call them
// with plain values, since no DOM runs in these tests.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { Modal, createModalStack, modalClosesOnEscape, modalTabTarget } from '../dist/index.js';

test('Modal hold: Tab from the last control goes to the first, never out', () => {
  assert.equal(modalTabTarget(3, 2, false), 0);
  assert.equal(modalTabTarget(1, 0, false), 0);
  // From the panel itself (focus as the dialog opens), Tab goes to the first control.
  assert.equal(modalTabTarget(3, -1, false), 0);
  // In the middle the browser moves focus, which stays inside.
  assert.equal(modalTabTarget(3, 0, false), null);
  assert.equal(modalTabTarget(3, 1, false), null);
});

test('Modal hold: Shift+Tab from the first control goes to the last, never out', () => {
  assert.equal(modalTabTarget(3, 0, true), 2);
  assert.equal(modalTabTarget(3, -1, true), 2);
  assert.equal(modalTabTarget(1, 0, true), 0);
  assert.equal(modalTabTarget(3, 2, true), null);
  assert.equal(modalTabTarget(3, 1, true), null);
});

test('Modal hold: a dialog with no control to reach keeps focus on itself', () => {
  assert.equal(modalTabTarget(0, -1, false), -1);
  assert.equal(modalTabTarget(0, -1, true), -1);
});

test('Modal hold: Escape closes only a dialog that can be closed, and no other key does', () => {
  const onClose = () => {};
  assert.equal(modalClosesOnEscape('Escape', onClose), true);
  assert.equal(modalClosesOnEscape('Escape', undefined), false);
  assert.equal(modalClosesOnEscape('Enter', onClose), false);
  assert.equal(modalClosesOnEscape('Esc ', onClose), false);
});

test('Modal hold: the page stops scrolling while a dialog is open and gets its scroll back as it was', () => {
  const stack = createModalStack();
  const page = { overflow: 'scroll' };
  const one = {};
  stack.push(one, page);
  assert.equal(page.overflow, 'hidden');
  assert.equal(stack.isTop(one), true);
  stack.remove(one, page);
  assert.equal(page.overflow, 'scroll');
  assert.equal(stack.size, 0);
  // A page with no overflow of its own gets none back.
  const plain = { overflow: '' };
  stack.push(one, plain);
  stack.remove(one, plain);
  assert.equal(plain.overflow, '');
});

test('Modal hold: two dialogs closed in either order give the scroll back as it was, and only the newest answers keys', () => {
  for (const order of [['a', 'b'], ['b', 'a']]) {
    const stack = createModalStack();
    const page = { overflow: 'auto' };
    const dialogs = { a: {}, b: {} };
    stack.push(dialogs.a, page);
    stack.push(dialogs.b, page);
    assert.equal(page.overflow, 'hidden');
    assert.equal(stack.isTop(dialogs.b), true);
    assert.equal(stack.isTop(dialogs.a), false);
    stack.remove(dialogs[order[0]], page);
    assert.equal(page.overflow, 'hidden', `still held with ${order[1]} open`);
    assert.equal(stack.isTop(dialogs[order[1]]), true);
    stack.remove(dialogs[order[1]], page);
    assert.equal(page.overflow, 'auto', `given back after closing ${order.join(' then ')}`);
    // Closing one twice changes nothing.
    stack.remove(dialogs.a, page);
    assert.equal(page.overflow, 'auto');
  }
});

test('Modal hold: the panel is focusable but not in the Tab order', () => {
  const markup = renderToStaticMarkup(createElement(Modal, { open: true, title: 'Add a closure' }, 'fields'));
  assert.match(markup, /<div role="dialog" aria-modal="true" aria-label="Add a closure" class="anser-modal__dialog" style="width:520px" tabindex="-1">/);
  assert.equal((markup.match(/tabindex=/g) ?? []).length, 1);
});

test("Modal hold: Modal ships as a client component, so a server page can draw it", () => {
  const modal = readFileSync(new URL('../dist/modal.js', import.meta.url), 'utf8');
  assert.match(modal, /^'use client';\n/);
  const bundle = readFileSync(new URL('../dist/index.js', import.meta.url), 'utf8');
  assert.ok(!bundle.includes('use client'), 'the rest of the bundle stays as it was');
  assert.ok(!bundle.includes('function ModalPanel'), 'the panel lives in modal.js only, so there is one stack');
  assert.match(bundle, /import \{ Modal \} from "\.\/modal\.js";|from "\.\/modal\.js"/);
  for (const name of ['modalTabTarget', 'modalClosesOnEscape', 'createModalStack']) {
    assert.ok(!bundle.includes(`function ${name}`), `${name} has one copy, in modal.js, the one the dialog uses`);
    assert.ok(modal.includes(`function ${name}`), name);
  }
});
