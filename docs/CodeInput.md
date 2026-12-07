---
category: Forms
---

# CodeInput

A one-time code as a row of boxes, one digit each, read as one group ("Six-digit code"), each box named "Digit 1 of 6" and on. A typed digit moves on to the next box, Backspace on an empty box moves back, and a paste or the phone's autofill of the whole code fills every box. The boxes carry no `name`: the form posts the code through a field of its own, so what it sends never depends on the boxes.

```tsx
const [code, setCode] = useState('');
<CodeInput value={code} onChange={setCode} autoFocus />
<input type="hidden" name="code" value={code} />
```

```tsx
<CodeInput value="418302" invalid />
```

Without `onChange` the boxes are read-only. `invalid` draws them in the danger colour after a code that did not work.
