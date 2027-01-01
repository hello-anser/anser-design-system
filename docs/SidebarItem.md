---
category: Navigation
---

# SidebarItem

One destination inside a `Sidebar`: 44px tall, 14.5px words, a 9px radius and a 20px icon, as the canvas's Sidebar board draws it. The active item is the screen the user is on — the raised fill, a hairline ring and the strong text colour, on exactly one item at a time. Renders an `<a>` when `href` is set, otherwise a `<button>`.

```tsx
<SidebarItem icon={<HomeIcon />} href="/app" active>Home</SidebarItem>
<SidebarItem icon={<CallsIcon />} href="/app/calls" badge={<Badge tone="answered">3</Badge>}>Calls</SidebarItem>
<SidebarItem href="/app/billing" title="Billing">Billing</SidebarItem>
```

`badge` takes a small trailing count; `icon` a leading glyph on `currentColor`. `title` is the tooltip a folded rail needs, where only the icon shows. Folded, the words stay in the markup for a screen reader and the badge is not shown.
