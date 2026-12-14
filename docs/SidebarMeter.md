---
category: Navigation
---

# SidebarMeter

The minutes card at the foot of a `Sidebar`, above the account row, as the canvas's Sidebar board draws it: "Minutes" and "used of included" in 13px, a 6px bar filled in Anser Blue, and the plan and its reset date under it, on the raised surface with a hairline and the 20px panel radius. A screen reader reads it as a meter. The bar is full at the allowance and stays full past it; the words carry the figure. Folded, the rail hides it, as the board does. Every figure comes from the screen: the card shows what it is given, and the figures here are examples, never a plan's allowance.

```tsx
<SidebarMeter label="Minutes" value={250} max={400} valueText="250 of 400" note="Resets 1 Dec" />
```

```tsx
<Sidebar
  footer={
    <>
      <SidebarMeter label="Minutes" value={940} max={1200} valueText="940 of 1,200" note="Resets 5 Jan" />
      <SidebarAccount initials="SD" name="Doyle Plumbing & Heating" detail="Sean Doyle · Owner" />
    </>
  }
>
  …
</Sidebar>
```
