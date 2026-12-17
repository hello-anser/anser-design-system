// BO-987: an open Drawer holds the keyboard and the page, as an open Modal
// does since BO-982, with the same hold and the same stack of open overlays.
// No DOM runs in these tests, so `holdOverlay` (what both panels call as they
// open) is driven against a small stand-in document.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { Drawer, createModalStack, holdOverlay, holdOverlayWhileShown } from '../dist/index.js';

/** A stand-in document: elements that take focus, a page style, key listeners. */
function page(overflow = 'auto') {
  class Node {}
  class HTMLElement extends Node {
    constructor(name, children = []) {
      super();
      this.name = name;
      this.children = children;
      this.isConnected = true;
      this.shown = true;
      this.parentElement = null;
      for (const child of children) child.parentElement = this;
    }
    focus() {
      doc.activeElement = this;
    }
    contains(other) {
      return other === this || this.children.some((child) => child.contains(other));
    }
    querySelectorAll() {
      return this.children.flatMap((child) => [child, ...child.querySelectorAll()]);
    }
    getClientRects() {
      return this.shown ? [{}] : [];
    }
  }
  const listeners = { keydown: new Set(), focusin: new Set() };
  const observers = [];
  class ResizeObserver {
    constructor(callback) {
      this.callback = callback;
      this.watching = false;
      observers.push(this);
    }
    observe() {
      this.watching = true;
    }
    disconnect() {
      this.watching = false;
    }
  }
  const watched = [];
  class MutationObserver {
    constructor(callback) {
      this.callback = callback;
      this.targets = [];
      watched.push(this);
    }
    observe(target, options) {
      this.targets.push({ target, options });
    }
    disconnect() {
      this.targets = [];
    }
  }
  const resized = () => observers.filter((o) => o.watching).forEach((o) => o.callback([]));
  const mutated = () => watched.filter((o) => o.targets.length > 0).forEach((o) => o.callback([]));
  const doc = {
    activeElement: null,
    documentElement: { style: { overflow } },
    defaultView: { HTMLElement, Node, ResizeObserver, MutationObserver },
    addEventListener: (type, fn) => listeners[type].add(fn),
    removeEventListener: (type, fn) => listeners[type].delete(fn),
  };
  const element = (name, children = []) => {
    const el = new HTMLElement(name, children);
    el.ownerDocument = doc;
    return el;
  };
  const press = (key, shiftKey = false) => {
    const event = { key, shiftKey, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
    for (const fn of [...listeners.keydown]) fn(event);
    return event;
  };
  return { doc, element, press, listeners, resized, observers, mutated, watched };
}

/** A panel with three controls, as a drawer with its Close button, a field and Save. */
function panel(p, name) {
  const controls = ['close', 'field', 'save'].map((part) => p.element(`${name} ${part}`));
  return { node: p.element(name, controls), controls };
}

test('Drawer hold: the panel takes focus as it opens and gives it back to what had it as it closes', () => {
  const p = page();
  const opener = p.element('row');
  opener.focus();
  const drawer = panel(p, 'drawer');
  const release = holdOverlay(drawer.node, { current: () => {} }, createModalStack());
  assert.equal(p.doc.activeElement, drawer.node);
  release();
  assert.equal(p.doc.activeElement, opener);
  assert.equal(p.listeners.keydown.size, 0);
  assert.equal(p.listeners.focusin.size, 0);
});

test('Drawer hold: Tab and Shift+Tab wrap inside the panel and never leave it', () => {
  const p = page();
  const drawer = panel(p, 'drawer');
  const release = holdOverlay(drawer.node, { current: () => {} }, createModalStack());
  // From the panel itself Tab goes to the first control, Shift+Tab to the last.
  assert.equal(p.press('Tab').defaultPrevented, true);
  assert.equal(p.doc.activeElement, drawer.controls[0]);
  drawer.controls[2].focus();
  p.press('Tab');
  assert.equal(p.doc.activeElement, drawer.controls[0]);
  p.press('Tab', true);
  assert.equal(p.doc.activeElement, drawer.controls[2]);
  // In the middle the browser moves focus, which stays inside.
  drawer.controls[1].focus();
  assert.equal(p.press('Tab').defaultPrevented, false);
  release();
});

test('Drawer hold: Escape calls onClose when there is one, and nothing without', () => {
  const p = page();
  let closed = 0;
  const release = holdOverlay(panel(p, 'drawer').node, { current: () => { closed += 1; } }, createModalStack());
  assert.equal(p.press('Escape').defaultPrevented, true);
  assert.equal(closed, 1);
  p.press('Enter');
  assert.equal(closed, 1);
  release();
  const q = page();
  const quiet = holdOverlay(panel(q, 'drawer').node, { current: undefined }, createModalStack());
  assert.equal(q.press('Escape').defaultPrevented, false);
  quiet();
});

test('Drawer hold: a dialog over a drawer answers keys first, and the page scrolls again once, closed in either order', () => {
  for (const order of [['drawer', 'dialog'], ['dialog', 'drawer']]) {
    const p = page('auto');
    const stack = createModalStack();
    let drawerClosed = 0;
    let dialogClosed = 0;
    const drawer = panel(p, 'drawer');
    const dialog = panel(p, 'dialog');
    const release = { drawer: holdOverlay(drawer.node, { current: () => { drawerClosed += 1; } }, stack) };
    assert.equal(p.doc.documentElement.style.overflow, 'hidden');
    release.dialog = holdOverlay(dialog.node, { current: () => { dialogClosed += 1; } }, stack);
    assert.equal(p.doc.activeElement, dialog.node);
    p.press('Escape');
    assert.deepEqual([drawerClosed, dialogClosed], [0, 1], 'only the dialog on top closes');
    p.press('Tab');
    assert.equal(p.doc.activeElement, dialog.controls[0], 'Tab stays in the dialog on top');
    release[order[0]]();
    assert.equal(p.doc.documentElement.style.overflow, 'hidden', `still held with the ${order[1]} open`);
    release[order[1]]();
    assert.equal(p.doc.documentElement.style.overflow, 'auto', `given back after ${order.join(' then ')}`);
    assert.equal(stack.size, 0);
  }
});

test('Drawer hold: the panel is focusable but not in the Tab order, its markup otherwise as before', () => {
  const markup = renderToStaticMarkup(createElement(Drawer, { open: true, title: 'Angry caller', onClose: () => {} }, 'fields'));
  assert.match(markup, /^<div class="anser-drawer"><div class="anser-drawer__scrim"><\/div><aside role="dialog" aria-modal="true" aria-label="Angry caller" class="anser-drawer__panel" style="width:520px" tabindex="-1"><div class="anser-drawer__head">/);
  assert.equal((markup.match(/tabindex=/g) ?? []).length, 1);
});

test('Drawer hold: Drawer ships as a client component holding the page through Modal\'s module, so there is one stack', () => {
  const drawer = readFileSync(new URL('../dist/drawer.js', import.meta.url), 'utf8');
  assert.match(drawer, /^'use client';\n/);
  assert.match(drawer, /import \{ holdOverlayWhileShown \} from "\.\/modal\.js";/);
  assert.match(drawer, /return holdOverlayWhileShown\(node, close\);/, 'the drawer holds on the page\'s one stack, the default');
  assert.ok(!drawer.includes('createModalStack'), 'no stack of its own');
  const bundle = readFileSync(new URL('../dist/index.js', import.meta.url), 'utf8');
  assert.match(bundle, /import \{ Drawer \} from "\.\/drawer\.js";/);
  assert.ok(!bundle.includes('function DrawerPanel'), 'the panel lives in drawer.js only');
  assert.ok(!bundle.includes('use client'), 'the rest of the bundle stays as it was');
  const modal = readFileSync(new URL('../dist/modal.js', import.meta.url), 'utf8');
  assert.ok(modal.includes('function holdOverlay('), 'the one hold, beside the one stack');
  assert.ok(modal.includes('function holdOverlayWhileShown('), 'and the drawer\'s, which takes it');
  assert.match(modal, /return holdOverlay\(node, close\);/, 'the dialog holds the same way');
});

test('Drawer hold: a drawer mounted open but not drawn holds nothing until it is drawn, and gives everything back when it is hidden again', () => {
  const p = page('auto');
  const opener = p.element('Change');
  opener.focus();
  const drawer = panel(p, 'drawer');
  drawer.node.shown = false;
  let closed = 0;
  const stack = createModalStack();
  const release = holdOverlayWhileShown(drawer.node, { current: () => { closed += 1; } }, stack);
  // Hidden: the page scrolls, focus stays where it was, no key is taken.
  assert.equal(p.doc.documentElement.style.overflow, 'auto');
  assert.equal(p.doc.activeElement, opener);
  assert.equal(p.press('Tab').defaultPrevented, false);
  assert.equal(p.press('Escape').defaultPrevented, false);
  assert.equal(closed, 0);
  // Its wrapper shows it: the hold is taken.
  drawer.node.shown = true;
  p.resized();
  assert.equal(p.doc.documentElement.style.overflow, 'hidden');
  assert.equal(p.doc.activeElement, drawer.node);
  p.press('Escape');
  assert.equal(closed, 1);
  // Hidden again: everything comes back, focus to what opened it.
  drawer.node.shown = false;
  p.resized();
  assert.equal(p.doc.documentElement.style.overflow, 'auto');
  assert.equal(p.doc.activeElement, opener);
  assert.equal(stack.size, 0);
  // Shown a second time it holds again, and the release ends it and stops watching.
  drawer.node.shown = true;
  p.resized();
  assert.equal(stack.size, 1);
  release();
  assert.equal(stack.size, 0);
  assert.equal(p.doc.documentElement.style.overflow, 'auto');
  assert.ok(p.observers.every((o) => !o.watching));
});

test('Drawer hold: a drawer drawn as it mounts holds at once', () => {
  const p = page('auto');
  const drawer = panel(p, 'drawer');
  const release = holdOverlayWhileShown(drawer.node, { current: () => {} }, createModalStack());
  assert.equal(p.doc.activeElement, drawer.node);
  assert.equal(p.doc.documentElement.style.overflow, 'hidden');
  release();
  assert.equal(p.doc.documentElement.style.overflow, 'auto');
});

test("Drawer hold: a wrapper's hidden attribute is read as it changes, without waiting for a frame", () => {
  const p = page('auto');
  const opener = p.element('Change');
  opener.focus();
  const drawer = panel(p, 'drawer');
  const wrapper = p.element('wrapper', [p.element('scrim'), drawer.node]);
  const form = p.element('form', [wrapper]);
  drawer.node.shown = false;
  const release = holdOverlayWhileShown(drawer.node, { current: () => {} }, createModalStack());
  // Every ancestor is watched for the attributes that show or hide it.
  const targets = p.watched.flatMap((o) => o.targets);
  assert.deepEqual(targets.map((t) => t.target.name), ['wrapper', 'form']);
  for (const t of targets) assert.deepEqual(t.options, { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
  // The wrapper drops `hidden`: the mutation alone takes the hold.
  drawer.node.shown = true;
  p.mutated();
  assert.equal(p.doc.documentElement.style.overflow, 'hidden');
  assert.equal(p.doc.activeElement, drawer.node);
  // And sets it again: the mutation alone gives it back.
  drawer.node.shown = false;
  p.mutated();
  assert.equal(p.doc.documentElement.style.overflow, 'auto');
  assert.equal(p.doc.activeElement, opener);
  release();
  assert.ok(p.watched.every((o) => o.targets.length === 0), 'the release stops watching');
});
