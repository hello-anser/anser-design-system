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

`name` posts the chosen value with a plain form, as a hidden input. `columns` sets how many cards a row (2 by default).
