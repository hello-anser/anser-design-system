// BO-976: one voice to choose, as the Receptionist and Voice library boards
// draw it, so the app stops drawing its own voice rows.

import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { parseCss, ruleValue, themeVars } from './css.mjs';
import { VoiceCard } from '../dist/index.js';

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
const PLAY = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z"></path></svg>';
const STOP = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 6h12v12H6z"></path></svg>';

test('VoiceCard unchosen: play, the name with its age, the note, and Choose', () => {
  assert.equal(
    html(h(VoiceCard, { name: 'Willa', age: 'Middle Aged', note: 'British, female, Cartesia' })),
    '<div class="anser-voice-card">' +
      `<button type="button" class="anser-voice-card__play" aria-label="Play Willa">${PLAY}</button>` +
      '<span class="anser-voice-card__words"><span class="anser-voice-card__title">' +
      '<span class="anser-voice-card__name">Willa</span><span class="anser-voice-card__age">Middle Aged</span></span>' +
      '<span class="anser-voice-card__note">British, female, Cartesia</span></span>' +
      '<button type="button" class="anser-voice-card__choose" aria-label="Choose Willa">Choose</button>' +
      '</div>',
  );
});

test('VoiceCard chosen: washed, and "In use" where Choose stood, with no Choose button', () => {
  const markup = html(h(VoiceCard, { name: 'Jacqueline', note: 'American, female, Young, Cartesia', chosen: true }));
  assert.match(markup, /^<div class="anser-voice-card anser-voice-card--chosen">/);
  assert.match(markup, /<span class="anser-voice-card__chosen">In use<\/span><\/div>$/);
  assert.ok(!markup.includes('anser-voice-card__choose'));
  assert.ok(!markup.includes('anser-voice-card__age'), 'no age given, none drawn');
  // The chosen words are the caller's when given.
  assert.match(html(h(VoiceCard, { name: 'Adam', chosen: true, chosenLabel: 'Chosen' })), /__chosen">Chosen</);
});

test('VoiceCard: no sample leaves out the play button; playing draws a stop square named Stop', () => {
  const none = html(h(VoiceCard, { name: 'Cleo', sample: false }));
  assert.ok(!none.includes('anser-voice-card__play'));
  assert.match(none, /^<div class="anser-voice-card"><span class="anser-voice-card__no-sample">No sample<\/span>/);
  assert.match(html(h(VoiceCard, { name: 'Cleo', sample: false, noSampleLabel: 'No clip' })), /no-sample">No clip</);
  const playing = html(h(VoiceCard, { name: 'Adam', playing: true }));
  assert.ok(playing.includes(`aria-label="Stop Adam">${STOP}</button>`));
});

test('VoiceCard: the accessible names and any other attribute are the caller’s', () => {
  const markup = html(
    h(VoiceCard, {
      name: 'Willa',
      note: 'British, female, ElevenLabs',
      playLabel: 'Play Willa, ElevenLabs',
      chooseLabel: 'Choose Willa, ElevenLabs',
      className: 'extra',
      'data-provider': 'elevenlabs',
      id: 'v-1',
    }),
  );
  assert.match(markup, /^<div class="anser-voice-card extra" data-provider="elevenlabs" id="v-1">/);
  assert.ok(markup.includes('aria-label="Play Willa, ElevenLabs"'));
  assert.ok(markup.includes('aria-label="Choose Willa, ElevenLabs"'));
});

test("VoiceCard: the board's measures, a 60px card, a 44px round play button and a 44px Choose", () => {
  const v = themeVars(sheet, {});
  assert.equal(ruleValue(sheet, '.anser-voice-card', 'display', v), 'flex');
  assert.equal(ruleValue(sheet, '.anser-voice-card', 'gap', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-voice-card', 'min-height', v), '60px');
  assert.equal(ruleValue(sheet, '.anser-voice-card', 'padding', v), '8px 14px');
  assert.equal(ruleValue(sheet, '.anser-voice-card', 'border-radius', v), '12px');
  assert.equal(ruleValue(sheet, '.anser-voice-card__play', 'width', v), '44px');
  assert.equal(ruleValue(sheet, '.anser-voice-card__play', 'height', v), '44px');
  assert.equal(ruleValue(sheet, '.anser-voice-card__play', 'flex-shrink', v), '0');
  assert.equal(ruleValue(sheet, '.anser-voice-card__choose', 'height', v), '44px');
  assert.equal(ruleValue(sheet, '.anser-voice-card__choose', 'text-decoration', v), 'underline');
  assert.equal(ruleValue(sheet, '.anser-voice-card__name', 'font-weight', v), '600');
  assert.equal(ruleValue(sheet, '.anser-voice-card__name', 'font-size', v), '0.9375rem');
  assert.equal(ruleValue(sheet, '.anser-voice-card__note', 'font-size', v), '0.8125rem');
  assert.equal(ruleValue(sheet, '.anser-voice-card__words', 'flex', v), '1 1 0');
  assert.equal(ruleValue(sheet, '.anser-voice-card__words', 'min-width', v), '0');
});

test('VoiceCard: every colour a token, in every theme, chosen and unchosen', () => {
  for (const [name, ctx] of Object.entries(CONTEXTS)) {
    const t = themeVars(sheet, ctx);
    assert.equal(ruleValue(sheet, '.anser-voice-card', 'background', t), t.get('--a-surface'), name);
    assert.equal(ruleValue(sheet, '.anser-voice-card', 'box-shadow', t), `inset 0 0 0 1px ${t.get('--a-border')}`, name);
    assert.equal(ruleValue(sheet, '.anser-voice-card', 'color', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-voice-card--chosen', 'background', t), t.get('--a-accent-wash'), name);
    assert.equal(
      ruleValue(sheet, '.anser-voice-card--chosen', 'box-shadow', t),
      `inset 0 0 0 2px ${t.get('--a-chosen-line')}`,
      name,
    );
    assert.equal(ruleValue(sheet, '.anser-voice-card__play', 'background', t), t.get('--a-text'), name);
    assert.equal(ruleValue(sheet, '.anser-voice-card__play', 'color', t), t.get('--a-surface'), name);
    assert.equal(ruleValue(sheet, '.anser-voice-card__note', 'color', t), t.get('--a-text-secondary'), name);
    assert.equal(ruleValue(sheet, '.anser-voice-card__choose', 'color', t), t.get('--a-text-link'), name);
    assert.equal(ruleValue(sheet, '.anser-voice-card__chosen', 'color', t), t.get('--a-text-link'), name);
  }
  const own = readFileSync(new URL('../src/components/VoiceCard/voice-card.css', import.meta.url), 'utf8');
  assert.ok(!/#[0-9a-f]{3,8}\b/i.test(own), 'no hex in the card');
});
