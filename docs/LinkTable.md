---
category: Data display
---

# LinkTable

Rows of links in columns, as the Callers board draws the client list: a head row of column labels on the sunken surface, then rows that are each one `<a href>` across the columns you hand it (each a label, a grid width such as `2fr`, a tone and tabular figures), at least 56px tall with a 1px line under each. A row with `aria-current="true"` is the chosen one: the blue wash with a 2px inset line. Under 720px the head row goes and each row stacks: the `title` column on its own line, then every other value with its label beside it. A screen reader hears each label before its value at every width. Put it inside the frame that holds it (a 20px card with its 1px line); it draws none of its own.

```tsx
<LinkTable
  columns={[
    { label: 'Name', width: '2fr', tone: 'title' },
    { label: 'Number', width: '1.4fr', figures: true },
    { label: 'Last call', width: '1fr', tone: 'secondary' },
    { label: 'Calls', width: '0.7fr', figures: true },
    { label: 'Bookings', width: '0.8fr', figures: true },
  ]}
  rows={[
    { key: 'c1', href: '/app/callers?caller=c1', 'aria-current': 'true', cells: ['Rachel Doyle', '07700 900461', 'Today', '3', '2'] },
    { key: 'c2', href: '/app/callers?caller=c2', cells: ['Mark Evans', '07700 900112', 'Today', '1', '0'] },
    { key: 'c3', href: '/app/callers?caller=c3', cells: ['Janet Price', '07700 900825', 'Mon', '4', '3'] },
  ]}
/>
```
