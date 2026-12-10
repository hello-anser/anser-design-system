---
category: Data display
---

# LineChart

Calls over days, as the Home board draws them: a five-tick y-axis from 0 with a hairline rule per tick, a smoothed line in Anser Blue over a light fill, a dot per point and a short label under each. Hovering a dot, or tabbing to it, shows its `tip`. `highlight` marks the one point that matters (today): its dot solid blue and larger where the rest are hollow, its label in bold. To a screen reader the chart is one image named by `summary`, and each dot is named by its tip.

```tsx
<LineChart
  data={[
    { label: 'M', value: 4, tip: '4 calls · Mon 17 Nov' },
    { label: 'T', value: 6, tip: '6 calls · Tue 18 Nov' },
    { label: 'W', value: 1, tip: '1 call · Wed 19 Nov' },
    { label: 'T', value: 7, tip: '7 calls · Thu 20 Nov' },
    { label: 'F', value: 5, tip: '5 calls · Fri 21 Nov' },
  ]}
  highlight={4}
  summary="Calls a day for the last 5 days. Lowest 1, highest 7, today 5, total 23."
/>
```

`height` sets the plot in pixels (default `172`); the labels sit below it. The ticks are whole numbers, the top one at least the largest value. All native `<div>` props pass through.
