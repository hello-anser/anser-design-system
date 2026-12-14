---
category: Data display
---

# LinkList

A list of `LinkRow`s, as the Main board lays out Home's Latest calls and Needs you: a `<ul>`, each row in its own list item, 4px apart, or 12px with `tone="raised"` for raised rows, or 8px with `start` for rows with a start part, as the Bookings board spaces its jobs. Extra attributes, such as `aria-label`, go on the list.

```tsx
<LinkList aria-label="Latest calls">
  <LinkRow href="/app/calls/c1" title="Mark Evans" note="Covers Solihull?" meta="19:05" />
  <LinkRow href="/app/calls/c2" title="Priya Shah" note="Water through the ceiling" meta="16:12" />
</LinkList>
```
