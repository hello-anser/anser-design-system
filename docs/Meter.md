---
category: Data display
---

# Meter

How much of an allowance is used, as the canvas's Home board draws its minutes card: the figure in 34px bold with its caption beside it, over a 10px bar filled in Anser Blue on the hairline colour. A screen reader reads it as a meter. The bar is full at the allowance and stays full past it; the words carry the figure. Every figure comes from the screen: the meter shows what it is given, and the figures here are examples, never a plan's allowance. Put it in a `Card` that titles it.

```tsx
<Card tone="grey" title="Minutes this month">
  <Meter label="Minutes used" value={250} max={400} figure="250" caption="of 400 used · resets 1 December" valueText="250 of 400" />
</Card>
```

```tsx
<Meter label="Minutes used" value={940} max={1200} figure="940" caption="of 1,200 used · resets 5 January" valueText="940 of 1,200" />
```
