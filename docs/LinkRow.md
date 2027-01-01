---
category: Data display
---

# LinkRow

A row that is one link, as the Main board draws Home's lists. The whole row presses through to `href`; inside it, the `title` (14.5px at 600) over an optional `note` (13px in the secondary colour, one line cut with an ellipsis), then an optional `end` part (a `Badge`, say) and an optional `meta` (13px, secondary, tabular figures, 64px wide and right-aligned, a longer one wrapping there) at the row's far end, 16px apart, at least 56px tall. `tone="raised"` is the board's Needs you row: the surface colour with a 1px inset line, padding 12px 16px, the note free to wrap, and an optional `action` word ("Answer", "Set") in the link colour, underlined, at the row's end. The action is words inside the row, never a second link: nothing inside a `LinkRow` may be a link. Every colour is a token; every other anchor attribute (`data-…`, `aria-…`) goes on the row.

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

`layout="stacked"` is the Calls board's list row: the `title` with the `meta` at that line's far end, the `note` under them (one line, cut with an ellipsis), then the `end` part (any nodes: a `Badge` with notes beside it), 6px apart, padding 12px 14px, a 1px line under the row. Give the chosen row `aria-current="true"` and it is drawn on the blue wash with a 2px inset line in the chosen-line colour. On a phone it is the Phone board's row, 10px 4px with no radius.

```tsx
<LinkList aria-label="Call list">
  <LinkRow
    layout="stacked"
    href="/app/calls?call=c1"
    aria-current="true"
    title="Rachel Doyle"
    meta="29 Aug, 09:15"
    note="No hot water, F1 on the boiler"
    end={<><Badge tone="booked" dot>Booked</Badge><span className="app-note"> 2:05</span></>}
  />
  <LinkRow layout="stacked" href="/app/calls?call=c2" title="Withheld" meta="29 Aug, 08:02" note="No summary yet" />
</LinkList>
```

A `start` part is the Bookings board's job row: the `start` (a booking's time, 16px at 600 in tabular figures, 72px wide) before the `title` and `note`, then the `end` part at 13px in the secondary colour, 16px apart, at least 64px tall, padding 10px 16px; with `tone="raised"` on the surface colour with its 1px inset line. On a phone the start is 56px wide and the end part sits under the note. Hold such rows in a `LinkList` with `start`, 8px apart. The stacked row draws no start part.

A row given no `href` is the same row drawn as a `div`, and is no link: a booking has no page of its own.

```tsx
<LinkList start aria-label="Wednesday 18 November">
  <LinkRow
    tone="raised"
    start="8:30"
    title="Rachel Doyle · Boiler repair"
    note="8:30 to 9:30 · B13 9DN"
    end="Booked on a call"
  />
  <LinkRow tone="raised" start="13:00" title="Tom Hughes · Radiators" note="13:00 to 14:00" end={<Badge tone="quiet" dot>Cancelled</Badge>} />
</LinkList>
```
