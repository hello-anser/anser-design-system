---
category: Data display
---

# StatusDot

A status dot, as the Main board draws Home's live chip: an 8px circle before the chip's words. `tone` is `booked` (the default, the booked text colour, the board's live green) or `missed` (the missed text colour, for a line whose calls go to the owner's own phone). It is always hidden from a screen reader, so the words beside it must say what it shows. Extra attributes, such as `data-status`, go on the dot. Every colour is a token. For a status pill with its own dot, use `Badge`.

```tsx
<ButtonLink href="/app/phone">
  <StatusDot />
  Live · answers after 10 seconds
</ButtonLink>
```

```tsx
<ButtonLink href="/app/billing">
  <StatusDot tone="missed" />
  Calls go to your phone
</ButtonLink>
```
