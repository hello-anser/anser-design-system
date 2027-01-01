---
category: Patterns
---

# CodePanel

The code a business dials to divert its phone, on the blue wash: a label, the code in tabular figures, a sentence and a row of actions. The default size, `md`, is the Getting live board's panel (16px padding, a 9px radius, 10px between parts, a 13px label at 600, the code at 24px and 700, a 14.5px sentence, actions 8px apart). `size="lg"` is the DivertHelpers board's phone page (20px padding, a 14px radius, 12px between parts, the code at 19px). The code wraps anywhere rather than overflowing a 390px screen. `code`, the sentence (`children`) and `actions` are each optional: a setting with no one code draws the label and the sentence alone. Extra attributes, such as `data-mode`, go on the root. Every colour is a token.

```tsx
<CodePanel
  label="Dial this once from your mobile"
  code="**61*01214960123**10#"
  data-mode="after_no_answer"
  actions={
    <>
      <Button variant="neutral" size="sm">Copy</Button>
      <Button variant="neutral" size="sm">Scan it</Button>
    </>
  }
>
  Your phone rings for 10 seconds first, then Anser answers.
</CodePanel>
```

```tsx
<CodePanel label="This one has no code">
  Your phone system sends calls on outside your opening hours. Your provider sets it.
</CodePanel>
```

```tsx
<CodePanel size="lg" label="Your code" code="**61*01214960123**10#" actions={<Button variant="primary" block>Copy the code</Button>} />
```
