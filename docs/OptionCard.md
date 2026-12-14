---
category: Forms
---

# OptionCard

One choice of a few, as a card with a radio ring. The chosen one is washed blue with a Blue Deep outline. Use `OptionCardGroup`, which owns the choosing, the arrow keys and the one tab stop.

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

A card can carry a `price` (15px, 600) under its label and `lines` under that, each its own 13px line, as the AdminCustomerNew board draws a plan:

```tsx
<OptionCardGroup
  label="Plan they bought"
  name="plan"
  columns={3}
  options={[
    { label: 'Solo', value: 'solo', price: '£119 a month', lines: ['500 minutes', '1 call at a time', '1 phone number'] },
    { label: 'Team', value: 'team', price: '£359 a month', lines: ['1,800 minutes', '3 calls at a time', '3 phone numbers'] },
  ]}
/>
```

`name` posts the chosen value with a plain form, as a hidden input. `columns` sets how many cards a row (2 by default).
