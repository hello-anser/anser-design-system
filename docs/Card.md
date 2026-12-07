---
category: Layout
---

# Card

A card, 20px radius and 20px padding, with a 17px title over a 13px note. The `tone` says what the card is for:

- `outline` (default): white with an outline, for something you change or a list you work in.
- `grey`: a summary you only read.
- `blue`: one nudge a page, never more.

```tsx
<Card title="Your opening hours" note="Anser answers every call, and says when you are open.">
  <p>Monday to Friday, 8am to 6pm.</p>
</Card>
<Card tone="grey" title="This month" note="38 calls answered, 11 booked." />
<Card tone="blue" title="Ring your number to hear Anser" note="It takes a minute, and it is how most people check." />
```

Set `padded={false}` when the card wraps edge-to-edge content like a table or a call list. `actions` is a right-aligned slot in the title row for a button or a label. All three of `title`, `note` and `actions` are optional.
