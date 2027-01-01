---
category: Data display
---

# ColumnList

Rows of plain values in columns, as the Billing board draws its invoices: no head row and no link across the row, each row at least 48px tall at 14.5px, its cells 16px apart and centred, a 1px line under each. The `columns` are the caller's, each a `width` (a grid track: `90px`, `1fr`, `auto`; `1fr` by default), a `tone` (`secondary`, the secondary colour, a date; `strong`, 600 weight, an amount) and `figures` (tabular figures). Each of the `rows` is its `key` and its `cells`, one per column in order; a cell may hold a `Badge` or a link of its own, and a link keeps a 44px target. Every row takes the list's tracks, so an `auto` column is as wide as its widest cell in any row and an empty cell keeps its column: an invoice with no PDF draws its amount on the same edge as the rest. Under 720px a row wraps: the other cells share its first line, in tracks still shared across the rows, the columns sized in `fr` taking the room, and each `secondary` cell drops to a line of its own under them at 13px. Every colour is a token; every other attribute goes on the list, or on a row from its entry in `rows`.

Use it for a short list of records that open nothing as a whole. A list whose rows each go somewhere is a `LinkTable`; a label and its value is a `PairRow`.

```tsx
<ColumnList
  aria-label="Invoices"
  columns={[
    { width: '90px', tone: 'secondary' },
    { width: '1fr' },
    { width: 'auto', tone: 'strong', figures: true },
    { width: 'auto' },
  ]}
  rows={[
    {
      key: 'in_0100',
      cells: ['12 Nov 2026', 'Invoice ANSER-0100', '£49.00', <a href="/invoices/in_0100.pdf" aria-label="Invoice ANSER-0100, PDF">PDF</a>],
    },
    {
      key: 'in_0099',
      cells: ['12 Oct 2026', <>Invoice ANSER-0099 <Badge tone="needs-you">Due</Badge></>, '£141.50', null],
    },
  ]}
/>
```
