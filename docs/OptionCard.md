---
category: Forms
---

# OptionCard

One choice of a few, as a card with a radio ring. The chosen one is washed blue with a Blue deep outline. Use `OptionCardGroup`, which owns the choosing, the arrow keys and the one tab stop.

```tsx
<OptionCardGroup
  label="When Anser answers"
  name="answer_when"
  defaultValue="no-answer"
  options={[
    { label: 'After no answer', value: 'no-answer', note: 'Your phone rings first.' },
    { label: 'Every call', value: 'every-call' },
  ]}
/>
```

A card given a `price` is the AdminCustomerNew board's plan tile: a column, 8px between its parts and 16px padding, its first row the label at 16px with the ring at that row's far end, then the price (14.5px, 600), then `lines`, each its own 13px line. A group whose options carry a price sets its cards 12px apart. A card with no price draws as above. The figures here are an example, a heating firm's own cover plans:

```tsx
<OptionCardGroup
  label="Cover they chose"
  name="cover"
  columns={3}
  options={[
    { label: 'Basic', value: 'basic', price: '£8 a month', lines: ['One boiler service a year', 'Phone help'] },
    { label: 'Boiler', value: 'boiler', price: '£14 a month', lines: ['One boiler service a year', 'Breakdown visits', 'Parts and labour'] },
    { label: 'Home', value: 'home', price: 'From £22 a month', lines: ['Boiler, plumbing and drains', 'Breakdown visits', 'Parts and labour'] },
  ]}
/>
```

`name` posts the chosen value with a plain form, as a hidden input. `columns` sets how many cards a row (2 by default).
