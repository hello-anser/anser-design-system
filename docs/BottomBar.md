---
category: Navigation
---

# BottomBar

The app's navigation on a phone, as the canvas's Phone board draws it: a bar fixed to the foot of the screen with four tabs in equal columns, each a 22px glyph over a 13px label at least 52px tall, the current one in the strong text colour at 600, and a hairline along its top. `BottomBarItem` is a tab that links somewhere; `BottomBarMore`, last, is "More": a native disclosure whose sheet opens above the bar and holds every destination the tabs leave out, grouped as the rail groups them, with the account row under them. The bar shows at every width: the screen decides when it replaces the rail (the app shows it below 720px).

```tsx
<BottomBar>
  <BottomBarItem href="/app" icon={<HomeGlyph />}>Home</BottomBarItem>
  <BottomBarItem href="/app/calls" icon={<CallsGlyph />} active>Calls</BottomBarItem>
  <BottomBarItem href="/app/bookings" icon={<BookingsGlyph />}>Bookings</BottomBarItem>
  <BottomBarMore>
    <SidebarSection label="Your receptionist">
      <SidebarItem href="/app/assistant">Set-up</SidebarItem>
      <SidebarItem href="/app/knowledge">Knowledge</SidebarItem>
    </SidebarSection>
    <SidebarAccount initials="SD" name="Doyle Plumbing & Heating" detail="Sean Doyle · Owner" />
  </BottomBarMore>
</BottomBar>
```

`notice` sits above the tabs and is never hidden, so a screen of invented numbers says so on a phone too. `BottomBarMore`'s `active` lights it when the screen being shown is one of those inside it, and marks it `aria-current="true"`, the current tab of the set: the link inside the sheet is the one marked as the page. The sheet's padding sits inside its height cap, so however long it is it stops short of the top of the screen.

```tsx
<BottomBar notice={<Badge tone="needs-you">Fixture data</Badge>}>
  <BottomBarItem href="/app" icon={<HomeGlyph />}>Home</BottomBarItem>
  <BottomBarItem href="/app/calls" icon={<CallsGlyph />}>Calls</BottomBarItem>
  <BottomBarItem href="/app/bookings" icon={<BookingsGlyph />}>Bookings</BottomBarItem>
  <BottomBarMore active>…</BottomBarMore>
</BottomBar>
```
