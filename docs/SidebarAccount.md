---
category: Navigation
---

# SidebarAccount

The account row at the foot of a `Sidebar`, as the canvas's Sidebar board draws it: the signed-in person's initials in a 36px circle, then the business in 14.5px/600 over a quieter 13px line (the person and their role), and an action on its own line under them, such as Sign out, its words in line with the name. (The Staff sidebar board draws Sign out at the end of the row; a business's name needs the width, so it goes underneath on both rails.) Folded, the initials alone show; the words stay for a screen reader and the action is not shown.

```tsx
<SidebarAccount
  initials="SD"
  name="Doyle Plumbing & Heating"
  detail="Sean Doyle · Owner"
  action={<form method="post" action="/sign-out"><Button type="submit" variant="ghost" size="sm">Sign out</Button></form>}
/>
```

`badge` sits above the row and is never hidden, folded or not: a screen that shows invented numbers says so there.

```tsx
<SidebarAccount
  initials="RO"
  name="Ridgeway Plumbing & Heating"
  detail="Rhian Owner · Account owner"
  badge={<Badge tone="needs-you">Fixture data</Badge>}
/>
```
