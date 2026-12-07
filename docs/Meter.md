---
category: Data display
---

# Meter

How much of an allowance is used, as the canvas's Home board draws its minutes card: the figure in 34px bold with its caption beside it, over a 10px bar filled in Anser Blue on the hairline colour. A screen reader reads it as a meter. The bar is full at the allowance and stays full past it; the words carry the figure. Every figure comes from the screen: the meter shows what it is given. Put it in a `Card` that titles it.

```tsx
<Card tone="grey" title="Minutes · Solo">
  <Meter label="Minutes used" value={312} max={500} figure="312" caption="of 500 used · resets 1 December" valueText="312 of 500" />
</Card>
```

```tsx
<Meter label="Minutes used" value={1240} max={1800} figure="1,240" caption="of 1,800 used · resets 5 January" valueText="1,240 of 1,800" />
```
