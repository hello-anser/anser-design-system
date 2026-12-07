---
category: Forms
---

# OptionCardGroup

A radio group of `OptionCard`s. Controlled with `value` and `onChange`, or uncontrolled with `defaultValue`; the arrow keys move the choice, and `name` posts it with the form.

```tsx
<OptionCardGroup
  label="Ring time before Anser answers"
  value={ring}
  onChange={setRing}
  columns={3}
  options={[
    { label: '15 seconds', value: '15' },
    { label: '20 seconds', value: '20' },
    { label: '30 seconds', value: '30' },
  ]}
/>
```
