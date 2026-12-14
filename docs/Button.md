---
category: Actions
---

# Button

Push button, 44px tall, as the canvas's Parts board draws it. **One blue button a section**, on the action that matters most. Red with an outline opens a confirm; solid red is the last press inside it.

```tsx
<Button variant="primary">Save changes</Button>
<Button>Cancel</Button>
<Button variant="ghost">See every call</Button>
<Button variant="danger">Delete this caller</Button>
<Button variant="danger-solid">Yes, delete it</Button>
```

`neutral` (the default) is the second action: the page colour with a Steel outline. `ghost` is a link in Blue Deep. Sizes: `md` (default) and `sm` for table rows; both are at least 44px tall, `sm` only tightens the type and padding.

`icon` takes a leading glyph. Given with no children, the button is icon-only, a 44px square, and **must** carry an `aria-label`; it throws without one, as does a `danger-solid` button with no words:

```tsx
<Button variant="ghost" icon={<CloseIcon />} aria-label="Close the drawer" />
```

All native `<button>` props pass through (`onClick`, `disabled`, `type`, …).

`block` makes the button as wide as what holds it, for the one action of a narrow form such as sign-in:

```tsx
<Button type="submit" variant="primary" block>Sign in</Button>
```

A press that goes to another page or place is a link, not a button: draw it with [`ButtonLink`](ButtonLink.md), which takes the same `variant`, `size`, `icon` and `block` and draws the same classes on an `<a href>`. Never write the `anser-btn` classes by hand on an anchor.
