---
category: Forms
---

# FilterChip

A pill that narrows a list, with an optional count. Pressed is ink with white words; not pressed is white with a Steel outline. 44px tall. `FilterChipGroup` lays a row of them out and names the row for a screen reader.

```tsx
<FilterChipGroup label="Show calls">
  <FilterChip label="All" count={38} pressed />
  <FilterChip label="Booked" count={11} onClick={() => show('booked')} />
  <FilterChip label="Message taken" count={9} onClick={() => show('message')} />
</FilterChipGroup>
```

`pressed` sets `aria-pressed`. All native `<button>` props pass through; `type` is `button` unless you say otherwise.
