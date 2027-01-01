---
category: Layout
---

# Card

A card as the canvas's page boards draw it (Settings, Call settings, Billing, Home and the rest): 14px radius and 24px padding, with a 19px title over a 13px note. The `tone` says what the card is for:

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

`size="small"` is the smaller card the Calls board draws beside a call and the Knowledge board draws for a question to answer: 20px padding, the title the same size.

```tsx
<Card size="small" title="Call details">
  <p>Rang at 9:14am, 2 minutes 40 seconds.</p>
</Card>
```

Set `padded={false}` when the card wraps edge-to-edge content like a table or a call list. `actions` is a right-aligned slot in the title row for a button or a label. All three of `title`, `note` and `actions` are optional.
