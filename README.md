# @anser/ui

The Anser design system: React components for the Anser product (the AI receptionist that answers every call). Built on the Anser brand guidelines v1.0 (January 2027): Ink `#0A0A2E` for words and dark buttons, Anser Blue `#1AA7FE` for the one thing that matters, Inter as the one family, and the supplied logo files placed, never retyped. Light theme default, dark via `data-theme="dark"` or the OS preference.

## Use

```tsx
import { AnserProvider, Button, Wordmark } from '@anser/ui';
import '@anser/ui/styles.css';

<AnserProvider theme="light">
  <Wordmark size={28} />
  <Button variant="primary">Start demo</Button>
</AnserProvider>
```

## Develop

```sh
npm ci
npm run build    # → dist/index.js, dist/index.d.ts, dist/anser.css, dist/fonts/, dist/logo/
npm test         # builds, then the token and Wordmark tests (node --test)
```

See `CONTRIBUTING.md` for the component contract. The guidelines and every logo file live in the app repo, `docs/brand/`.

## Tokens, v3 (BO-1350, 2027-01-01)

`src/styles/tokens.css` Part A is the brand guidelines v1.0: the palette (`--anser-ink`, `--anser-blue`, ...), the semantic `--a-*` layer that components use, each with a dark partner, and the type, spacing, radius and motion scales. The guidelines draw no dark theme, so the dark partners are ours. New in v3: `--a-action`, `--a-action-hover` and `--a-text-on-action` (the dark Ink button), `--a-accent-hover`, `--a-accent-line` (the edge of a blue card), `--a-text-body` (long-form text), `--anser-weight-heading` (headings are Medium, never bold), `--anser-size-card`, `--anser-radius-plan` and `--anser-radius-panel`. `--a-text-on-accent` is white since v3, for a button's words and short labels only (2.6:1). Part B adds an explicit-light partner, the controls' tokens from Ali's canvas Parts board (BO-784: `--a-control-line`, the Steel edge of anything you type in or press; `--a-chosen-line`; `--a-danger` and `--a-text-on-danger`; a text and a wash for the booked and missed labels; and `--anser-radius-bar`, 14px), the save bar's surface and shadow (BO-424: `--a-bar-surface` and `--a-bar-shadow`, the Dock board's card), the sign-in pages' aside (BO-798: `--a-aside-surface`, `--a-aside-text` and `--a-aside-muted`, the boards' ink panel), the two logo display switches Wordmark reads, and the old names below.

### Old token names (aliases, removed in the release after BO-412 to BO-415)

Every `--anser-*` name the June set defined still resolves, as an alias onto the nearest semantic token, so no component or page breaks mid-migration. New code uses the `--a-*` names.

| June name | Now |
|---|---|
| `--anser-navy` | `--anser-ink` |
| `--anser-amber` | `--a-accent` |
| `--anser-bg` | `--a-surface` |
| `--anser-panel` | `--a-surface-raised` |
| `--anser-panel-2`, `--anser-panel-3` | `--a-surface-sunken` |
| `--anser-line` | `--a-border` |
| `--anser-text` | `--a-text` |
| `--anser-muted`, `--anser-faint`, `--anser-steel` | `--a-text-secondary` |
| `--anser-amber-soft` | `--a-accent-wash` |
| `--anser-amber-strong` | `--a-text-link` |
| `--anser-green` | `--a-status-booked` |
| `--anser-red` | `--a-status-missed` |
| `--anser-red-soft` | `--a-status-missed` at 14% (`color-mix`) |
| `--anser-sidebar-bg` | `--a-surface` |
| `--anser-sidebar-card`, `--anser-sidebar-hover` | `--a-surface-raised` |
| `--anser-sidebar-input` | `--a-surface-sunken` |
| `--anser-sidebar-line` | `--a-border` |
| `--anser-sidebar-text`, `--anser-sidebar-faint` | `--a-text-secondary` |
| `--anser-sidebar-strong` | `--a-text` |
| `--anser-topbar-bg` | `--a-surface` at 85% (`color-mix`) |
| `--anser-neutral-btn-bg` | `--a-text` |
| `--anser-neutral-btn-text` | `--a-surface` |
| `--anser-font-sans`, `--anser-font-mono` | `--anser-font` (Inter) |
| `--anser-radius` | `--anser-radius-md` (9px) |
| `--anser-radius-sm`, `--anser-radius-lg`, `--anser-radius-pill` | the brand's own names now: 6px, 14px, 999px |

`.anser-label` is now a sentence-case fine label (Inter, 13px, secondary): the June mono, uppercase, letter-spaced idiom is gone because the brand forbids all caps. `.anser-mono` is Inter with tabular figures. `Wordmark`'s `sub` prop is accepted and ignored until the aliases go.
