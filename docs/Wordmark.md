---
category: Foundations
---

# Wordmark

The Anser logo, placed from the supplied SVG files (brand guidelines v1.0), never retyped: `anser-wordmark-gradient.svg` on light, `anser-wordmark-white.svg` on dark, and the app icon (`anser-app-icon.svg`, a white "a" on an Ink square) whenever the wordmark would be narrower than 84px, which is any `size` under 17. Never recolour, stretch or redraw it, add a full stop, or put anything inside its clear space (the height of the "a" on every side).

```tsx
<Wordmark size={32} />
<Wordmark size={22} />
<Wordmark variant="icon" size={40} />
```

`size` is the height in pixels; the width follows the file. `icon` always places the app icon. `lockup` is the June name and renders the same as `wordmark`; `sub` is ignored.
