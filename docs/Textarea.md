---
category: Forms
---

# Textarea

A text box of more than one line: a client's notes, what a custom rule says, the addresses that get the monthly invoice. It is one of the `Input` family: the same field, label, hint and error, so it looks like the input beside it and changes when the input does. It draws at its `rows` (4 unless given) and is not resized by hand, as every board draws it.

```tsx
<Textarea
  label="Notes"
  name="notes"
  rows={3}
  maxLength={4000}
  defaultValue="Worcester Bosch combi, fitted 2019. Side gate, not the front door."
/>
<Textarea
  label="What it does"
  name="then"
  rows={5}
  placeholder="Say we work Saturday mornings and offer to book one"
  hint="What your receptionist should say or do."
/>
<Textarea
  label="Who gets the monthly invoice"
  name="emails"
  rows={3}
  defaultValue="accounts@smithsplumbing"
  error="accounts@smithsplumbing is not an email address."
/>
```

`hint` sits below the box; `error` replaces it, turns the border red and sets `aria-invalid`. Every native `<textarea>` attribute passes through (`name`, `id`, `defaultValue`, `maxLength`, `required`, `placeholder`, `aria-label`, …). It holds no state, so it renders on the server and posts with a plain form.
