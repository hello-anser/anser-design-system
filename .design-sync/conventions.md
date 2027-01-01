# Building with @anser/ui

Anser is the AI receptionist that answers every call. Build to the brand guidelines v1.0 (January 2027): mostly white, Ink words, one deliberate touch of Anser Blue, nothing decorative.

## Wrap every screen

Wrap the whole screen in `AnserProvider` — it applies the Inter type, the canvas colour, and the theme. Components outside it render on an unthemed canvas.

```tsx
<AnserProvider theme="light">…screen…</AnserProvider>
```

`theme="light"` is the product default (white); `theme="dark"` flips every token. Never hard-code theme colours — use tokens and both themes work automatically.

## The styling idiom: tokens, not invented CSS

Components carry their look via props (`variant`, `tone`, `size`, `emphasis`). For your own layout glue, style with the CSS custom properties the system ships — never hex literals, never made-up class names:

- Surfaces: `--a-surface` (the page), `--a-surface-raised` (grey cards and bands), `--a-surface-sunken` (wells), `--a-border` (hairlines)
- Text: `--a-text`, `--a-text-body` (long-form), `--a-text-secondary`, `--a-text-link`
- Brand: `--a-accent` (fills and marks), `--a-accent-wash` and `--a-accent-line` (a blue card and its edge), `--a-action` (the dark Ink button)
- Call outcomes only: `--a-status-answered`, `--a-status-booked`, `--a-status-missed`
- Type: `--anser-font` (Inter); headings `--anser-weight-heading` (Medium, never bold)
- Radii: `--anser-radius-md` 9px (controls), `--anser-radius-lg` 14px (cards), `--anser-radius-plan` 20px (plan cards), `--anser-radius-panel` 24px (dialogs and drawers), `--anser-radius-pill` (labels)

Two shipped utility classes: `anser-label` (a small sentence-case label) and `anser-mono` (tabular figures for phone numbers, durations and times).

## One blue button

Per screen: **one** `Button variant="primary"`, for the main action. Every other action that does something is `variant="ink"`, and the second choice is the plain button. White on blue is for a button's words and short labels only; longer text on blue is Ink.

## Content voice

Plain-spoken, in jobs and money, never AI jargon: "14 calls recovered this week", "Boiler repair — booked for Thu 9am", UK phone numbers (07911 123456). A stat is anchored by a small caption citing its period or source.

## Where the truth lives

Read `styles.css` (tokens + every component's CSS) before styling anything custom, and each component's `.prompt.md` for its API and intended use.

## Idiomatic example

```tsx
<AnserProvider theme="light">
  <div style={{ padding: 24, display: 'grid', gap: 14 }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
      <StatTile label="Calls this period" value="214" caption="1–13 July" />
      <StatTile label="Missed-call recoveries" value="14" caption="Jobs saved from voicemail" emphasis />
      <StatTile label="Appointments booked" value="31" caption="Synced to Google Calendar" />
    </div>
    <Card title="Recent calls" note="Live from your Anser line" actions={<Button variant="ghost" size="sm">View all</Button>}>
      <Table
        columns={['Time', 'Caller', 'Outcome']}
        rows={[[<span className="anser-mono">14:22</span>, <span className="anser-mono">07911 123456</span>, <Badge dot tone="booked">Booked</Badge>]]}
      />
    </Card>
    <Button variant="primary">Start demo</Button>
  </div>
</AnserProvider>
```
