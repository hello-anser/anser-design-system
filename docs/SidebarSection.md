---
category: Navigation
---

# SidebarSection

A labelled group of `SidebarItem`s inside a `Sidebar`. The label renders as written, in sentence case, 13px/600 in the secondary text colour, with 24px of air above the group — quiet structure, not decoration. An optional `icon` sits before the label, such as the lock on the staff rail's "Superadmin only". Folded, the label is hidden from the eye and kept for a screen reader.

```tsx
<SidebarSection label="Your receptionist">
  <SidebarItem href="/app/assistant">Set-up</SidebarItem>
  <SidebarItem href="/app/knowledge">Knowledge</SidebarItem>
</SidebarSection>
<SidebarSection label="Superadmin only" icon={<LockIcon />}>
  <SidebarItem href="/admin/switches">Switches</SidebarItem>
</SidebarSection>
```
