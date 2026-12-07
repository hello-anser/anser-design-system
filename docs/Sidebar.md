---
category: Navigation
---

# Sidebar

The app's left navigation rail, as the canvas's Sidebar board draws it — `Sidebar` (the frame), `SidebarSection` (a labelled group), `SidebarItem` (one destination) and `SidebarAccount` (the account row at the foot). It is 248px open and folds to 94px: the mark alone at the top, each item its icon alone, the account row its initials. The active item is the raised fill with a hairline ring; everything else is the secondary text colour. Colours come only from the semantic tokens, so both themes hold.

```tsx
<Sidebar
  collapsed={folded}
  onCollapsedChange={setFolded}
  footer={
    <SidebarAccount
      initials="SD"
      name="Doyle Plumbing & Heating"
      detail="Sean Doyle · Owner"
      action={<form method="post" action="/sign-out"><Button type="submit" variant="ghost" size="sm">Sign out</Button></form>}
    />
  }
>
  <SidebarItem icon={<HomeIcon />} href="/app" active>Home</SidebarItem>
  <SidebarItem icon={<CallsIcon />} href="/app/calls" badge={<Badge tone="answered">3</Badge>}>Calls</SidebarItem>
  <SidebarSection label="Your receptionist">
    <SidebarItem icon={<RulesIcon />} href="/app/rules">Rules</SidebarItem>
  </SidebarSection>
</Sidebar>
```

`collapsed` is controlled: the screen keeps it (and remembers it). With `onCollapsedChange` the rail draws its fold tab on its edge, an 18 by 44 tab with `aria-expanded` and the words "Fold the menu" or "Open the menu", and the folded mark opens the rail too. Without it there is nothing to press. Folded, an item's words, a group's label and the account's name are hidden from the eye and kept for a screen reader; counts and the account's action are not shown.

`tone="staff"` is the staff rail: always dark, whatever the page's theme (the rail takes the dark theme's tokens on its own element), with a "Staff" chip beside the wordmark.

```tsx
<Sidebar tone="staff" footer={<SidebarAccount initials="AA" name="Ali Abood" detail="Superadmin" />}>
  <SidebarItem href="/admin/tenants" active>Customers</SidebarItem>
  <SidebarSection label="Superadmin only" icon={<LockIcon />}>
    <SidebarItem href="/admin/switches">Switches</SidebarItem>
  </SidebarSection>
</Sidebar>
```

The `header` slot defaults to the wordmark at 26px; pass your own node to replace it, or `null` to remove it. The rail fills the height of its parent; the nav scrolls if it must and the footer stays pinned.

`SidebarAccount`'s `badge` sits above the row and is never hidden, folded or not: it is where a screen of invented numbers says "Fixture data".
