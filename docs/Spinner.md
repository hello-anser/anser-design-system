---
category: Foundations
---

# Spinner

Something is on its way that the screen will show by itself, such as the first test call on Getting live: a hairline ring with a Blue Deep arc turning once a second, still under reduced motion. It never stands in for words; a wait is always said beside it. Without a `label` it is decorative and hidden from screen readers.

```tsx
<span style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
  <Spinner />
  Waiting for your test call
</span>
```

```tsx
<Spinner size="sm" label="Waiting for your call" />
```
