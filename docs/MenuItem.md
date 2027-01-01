---
category: Overlay
---

# MenuItem

One action inside a `Menu`: a 44px row at 14.5px, a button by default and a link when it has an `href`. `tone="danger"` sets it in red, for the action that removes something, which then opens its own confirm. Give the first item `autoFocus`, so the list opens with focus on it.

```tsx
<MenuItem autoFocus onClick={() => setDialog('answer')}>Change who answers</MenuItem>
<MenuItem href="/app/getting-live">How to divert your phone</MenuItem>
<MenuItem tone="danger" onClick={() => setDialog('delete')}>Delete phone number</MenuItem>
```
