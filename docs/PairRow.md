---
category: Data display
---

# PairRow

A pair row, as the PhoneHours board draws the week and the closures and the Bookings board draws the job types: what it is, the `label`, on the left at 14.5px/600, and its `value` on the right at 14.5px in the secondary colour, right-aligned and taking the room the label leaves, so it wraps before the label does; the label's column is as wide as its words up to 60% of the row, so a long label wraps before a short value ("2 hours") is broken in two. `tabular` sets the value in tabular figures (hours, a length); `valueTone="text"` puts it in the ink, the board's open day. An optional `end` part after the value holds what you press (a `Button`, or a small form holding one) and never shrinks; an optional `note` sits on a line of its own under the row, across its width (a `Badge`). `size` is `40` (the default, the week and the closures) or `44` (the job types), the row's least height. On a phone a row with an `end` part puts the label and the end on one line and the value under them.

`as="form"` makes the row its own `form`: its `method`, `action` and other attributes go on the form, and its children, drawn first and laid out nowhere, are the form's hidden fields. Without it the row is a `div`, and its children are drawn the same way (the hidden fields a row carries for the form round it). Every colour is a token; every other attribute (`id`, `data-…`, `aria-…`) goes on the row.

Hold rows in a `PairList`: a list, one row an item, a 1px line between rows and none under the last.

```tsx
<PairList>
  <PairRow label="Monday" value="8:00 to 18:00" valueTone="text" tabular />
  <PairRow label="Sunday" value="Closed" />
</PairList>
```

```tsx
<PairList>
  <PairRow
    as="form"
    method="post"
    action="/app/phone/closures"
    label="Fri 25 Dec"
    value="Closed all day"
    end={<Button type="submit" variant="ghost" size="sm" aria-label="Remove the closure on Fri 25 Dec">Remove</Button>}
  >
    <input type="hidden" name="action" value="remove" />
    <input type="hidden" name="from" value="2026-12-25" />
  </PairRow>
</PairList>
```

```tsx
<PairList>
  <PairRow size={44} label="Boiler service" value="1 hour" tabular note={<Badge tone="quiet">Not offered on calls yet</Badge>} />
</PairList>
```
