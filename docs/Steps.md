---
category: Navigation
---

# Steps

Where a person is in a short flow, such as sign-up: a mark for each step, a green tick once done, ink on the step being taken and a quiet outline after it, joined by a line that turns green up to the step being taken, each name under its mark. Which step is current is the page's to say.

```tsx
<Steps label="Sign-up steps" steps={['Your details', 'Your plan', 'Payment', 'Ready']} current={1} />
```

```tsx
<Steps label="Sign-up steps" steps={['Your details', 'Your plan', 'Payment', 'Ready']} current={3} />
```
