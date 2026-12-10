---
category: Foundations
---

# Icon

One glyph from the boards, an inline SVG stroked in the colour around it, so it is always a token and follows the theme: `mail`, `clock`, `message`, `check`, `shield-check`, `lock` and `arrow-right`, each path taken from the board that draws it. It sits beside the words it marks and never replaces them, so without a `label` it is hidden from screen readers. `tone` picks a semantic colour: `muted`, `positive` (the booked green a plan's included lines are ticked in) or `info` (Blue Deep, the link colour).

```tsx
<li style={{ display: 'grid', gridTemplateColumns: '20px 1fr', gap: 10 }}>
  <Icon name="check" tone="positive" />
  Up to 1,800 minutes of calls a month
</li>
```

```tsx
<Button variant="primary">
  Continue to payment <Icon name="arrow-right" />
</Button>
```
