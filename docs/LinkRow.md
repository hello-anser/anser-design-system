---
category: Data display
---

# LinkRow

A row that is one link, as the Main board draws Home's lists. The whole row presses through to `href`; inside it, the `title` (15px at 600) over an optional `note` (13px in the secondary colour, one line cut with an ellipsis), then an optional `end` part (a `Badge`, say) and an optional `meta` (13px, secondary, tabular figures, 64px wide and right-aligned, a longer one wrapping there) at the row's far end, 16px apart, at least 56px tall. `tone="raised"` is the board's Needs you row: the surface colour with a 1px inset line, padding 12px 16px, the note free to wrap, and an optional `action` word ("Answer", "Set") in the link colour, underlined, at the row's end. The action is words inside the row, never a second link: nothing inside a `LinkRow` may be a link. Every colour is a token; every other anchor attribute (`data-…`, `aria-…`) goes on the row.

Hold rows in a `LinkList`: a list, one row an item, 4px apart, or 12px with `tone="raised"`.

```tsx
<LinkList aria-label="Latest calls">
  <LinkRow
    href="/app/calls/c1"
    title="Sarah Mitchell"
    note="Boiler not firing, wants someone today"
    end={<Badge tone="booked" dot>Booked, Thu 9am</Badge>}
    meta="09:12"
  />
  <LinkRow href="/app/calls/c2" title="07700 900218" end={<Badge tone="missed" dot>Missed</Badge>} meta="08:47" />
</LinkList>
```

```tsx
<LinkList tone="raised">
  <LinkRow
    tone="raised"
    href="/app/knowledge"
    title="4 questions it could not answer"
    note="Answer once and it knows next time"
    action="Answer"
  />
</LinkList>
```
