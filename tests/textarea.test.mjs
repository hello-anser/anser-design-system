// BO-949: a text box of more than one line, one of the Input family, so the
// app's notes, rules, address lists and the complaint form stop drawing
// their own.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';

import { parseCss } from './css.mjs';
import { Input, Textarea } from '../dist/index.js';

const h = createElement;
const html = (el) => renderToStaticMarkup(el);
const css = readFileSync(new URL('../dist/anser.css', import.meta.url), 'utf8');
const sheet = parseCss(css);

test('Textarea: a label over one textarea, drawn with Input\'s field, 4 rows unless given', () => {
  assert.equal(
    html(h(Textarea, { label: 'Notes', name: 'notes' })),
    '<label class="anser-input anser-textarea"><span class="anser-label anser-input__label">Notes</span><textarea class="anser-input__field anser-textarea__field" rows="4" name="notes"></textarea></label>',
  );
  assert.equal(
    html(h(Textarea, { name: 'text', rows: 7 })),
    '<label class="anser-input anser-textarea"><textarea class="anser-input__field anser-textarea__field" rows="7" name="text"></textarea></label>',
  );
});

test('Textarea: the label and the field carry the same classes as Input\'s', () => {
  const input = html(h(Input, { label: 'Name', name: 'name' }));
  const box = html(h(Textarea, { label: 'Name', name: 'name' }));
  assert.ok(input.includes('<span class="anser-label anser-input__label">Name</span>'));
  assert.ok(box.includes('<span class="anser-label anser-input__label">Name</span>'));
  assert.match(box, /<textarea class="anser-input__field /);
});

test('Textarea: a hint below the box, and an error in its place that marks the box invalid', () => {
  const hinted = html(h(Textarea, { label: 'What it does', name: 'then', hint: 'What your receptionist should say or do.' }));
  assert.match(hinted, /<\/textarea><span class="anser-input__hint">What your receptionist should say or do\.<\/span><\/label>$/);
  assert.ok(!hinted.includes('aria-invalid'));
  assert.ok(!hinted.includes('anser-input--error'));

  const wrong = html(
    h(Textarea, { label: 'Invoice emails', name: 'emails', hint: 'One on each line.', error: 'accounts@smithsplumbing is not an email address.' }),
  );
  assert.match(wrong, /^<label class="anser-input anser-textarea anser-input--error">/);
  assert.match(wrong, /<textarea class="anser-input__field anser-textarea__field" rows="4" aria-invalid="true" name="emails"><\/textarea>/);
  assert.match(wrong, /<span class="anser-input__error">accounts@smithsplumbing is not an email address\.<\/span><\/label>$/);
  assert.ok(!wrong.includes('One on each line.'));

  const plain = html(h(Textarea, { name: 'notes' }));
  assert.ok(!plain.includes('anser-input__hint'));
  assert.ok(!plain.includes('anser-input__error'));
});

test('Textarea: every native attribute reaches the textarea, the default value as its text, a class on the label', () => {
  const markup = html(
    h(Textarea, {
      id: 'complaint-body',
      name: 'body',
      rows: 8,
      maxLength: 5000,
      required: true,
      placeholder: 'Say what happened in your own words.',
      'aria-label': 'What happened',
      defaultValue: 'The boiler & the <tap>',
      className: 'cf-box',
      'data-field': 'body',
    }),
  );
  assert.equal(
    markup,
    '<label class="anser-input anser-textarea cf-box"><textarea class="anser-input__field anser-textarea__field" rows="8" id="complaint-body" name="body" maxLength="5000" required="" placeholder="Say what happened in your own words." aria-label="What happened" data-field="body">The boiler &amp; the &lt;tap&gt;</textarea></label>',
  );
});

test('Textarea: rendered to a string on the server, inside a form that posts, with no state of its own', () => {
  const page = renderToString(
    h('form', { method: 'post', action: '/api/complaint' }, h(Textarea, { label: 'What happened?', name: 'body', rows: 8 })),
  );
  assert.match(page, /^<form method="post" action="\/api\/complaint"><label class="anser-input anser-textarea"><span[^>]*>What happened\?<\/span><textarea [^>]*name="body"><\/textarea><\/label><\/form>$/);
});

test('Textarea: its own rule sets no colour, so its colours are Input\'s tokens', () => {
  const own = sheet.filter((r) => r.selectors.some((s) => s.includes('anser-textarea')));
  assert.ok(own.length > 0);
  for (const r of own) {
    for (const [p, v] of r.decls) {
      assert.ok(!/color|background|border|shadow/.test(p), `${r.selectors.join(', ')} sets ${p}`);
      assert.ok(!/#[0-9a-f]{3,8}\b/i.test(v), `${r.selectors.join(', ')} ${p}: ${v}`);
    }
  }
  const field = sheet.find((r) => r.selectors.includes('.anser-textarea__field'));
  assert.deepEqual(Object.fromEntries(field.decls), { resize: 'none', 'line-height': '1.5' });
});
