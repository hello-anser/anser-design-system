---
category: Overlay
---

# Menu

A row's actions behind one three-dot button: a 44px square that opens a raised list under it, right-aligned, with an optional heading and one `MenuItem` per action. The one that removes something is `tone="danger"`. The button needs a `label` that names the row ("Actions for 0121 496 0123"), because it carries no words. One tab stop: the arrow keys, Home and End move through the items, Escape closes the list and puts focus back on the button, and a click outside the list or a press on an item closes it. Rendered in place, with no portal; controlled with `open` and `onOpenChange`, or left to keep its own state.

```tsx
<Menu label="Actions for 0121 496 0123" heading="Actions">
  <MenuItem autoFocus onClick={() => setDialog('answer')}>Change who answers</MenuItem>
  <MenuItem onClick={copyNumber}>Copy number</MenuItem>
  <MenuItem onClick={() => setDialog('name')}>Rename</MenuItem>
  <MenuItem tone="danger" onClick={() => setDialog('delete')}>Delete phone number</MenuItem>
</Menu>
```
