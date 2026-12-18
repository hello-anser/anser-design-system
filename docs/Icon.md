---
category: Foundations
---

# Icon

One glyph from the boards, an inline SVG stroked in the colour around it, so it is always a token and follows the theme: `mail`, `clock`, `message`, `check`, `shield-check`, `lock` and `arrow-right` from the sign-up boards, `book`, `calendar`, `phone-forward`, `chat` and `person` from the Receptionist board's "What it can do" tiles (whose email tile is `mail`), `home`, `phone` (a handset), `people`, `bubble` (a speech bubble with no lines), `checklist`, `sliders`, `card` and `gear` from the Sidebar board's nav (whose bookings, knowledge and phone and hours glyphs are `calendar`, `book` and `clock`), `chevron-right` from the Rules board's rows, `alert` and `copy` from the DivertHelpers board, `qr` (a square code, Scan it) and `headset` (Test call) from the GettingLive board (whose Copy glyph is `copy`), `building`, `screen`, `pulse` and `toggle` from the AdminSidebar board's staff rail (whose Team glyph is `people` and whose "Superadmin only" lock is `lock`), `chevron-left` from the staff boards' back links (AdminCustomerNew, AdminCustomer, AdminDemo), `voices` (a waveform) from the Receptionist board's "Browse voices" button, and `search` (a magnifier) from the Calls and Voice library boards' search fields, each path taken from the board that draws it. It sits beside the words it marks and never replaces them, so without a `label` it is hidden from screen readers. `tone` picks a semantic colour: `muted`, `positive` (the booked green a plan's included lines are ticked in) or `info` (Blue Deep, the link colour).

```tsx
<li style={{ display: 'grid', gridTemplateColumns: '20px 1fr', gap: 10 }}>
  <Icon name="check" tone="positive" />
  Every call answered, day and night
</li>
```

```tsx
<Button variant="primary">
  Continue to payment <Icon name="arrow-right" />
</Button>
```

```tsx
<span style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--a-surface-sunken)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
  <Icon name="calendar" size={22} />
</span>
```

```tsx
<SidebarItem href="/app/rules" icon={<Icon name="checklist" size={20} strokeWidth={1.75} />}>
  Rules
</SidebarItem>
```

```tsx
<Button variant="neutral" size="sm" icon={<Icon name="qr" size={18} />}>
  Scan it
</Button>
```

```tsx
<Button variant="primary" icon={<Icon name="headset" size={18} />}>
  Test call
</Button>
```

```tsx
<a href="/admin/tenants">
  <Icon name="chevron-left" size={18} />
  Customers
</a>
```
