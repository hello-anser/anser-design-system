---
category: Actions
---

# Button

Push button, as the brand guidelines draw it: 40px tall (44px under a finger), 9px corners, sentence case. **One blue button a screen**, on the action that matters most; the dark `ink` button for every other action that does something. Red with an outline opens a confirm; solid red is the last press inside it.

```tsx
<Button variant="primary">Save changes</Button>
<Button variant="ink">Add a closure</Button>
<Button>Cancel</Button>
<Button variant="ghost">See every call</Button>
<Button variant="danger">Delete this caller</Button>
<Button variant="danger-solid">Yes, delete it</Button>
```

`neutral` (the default) is the second choice: the page colour with a hairline. `ghost` is a link in Blue deep. Sizes: `md` (default) and `sm` for table rows; both are the same height, `sm` only tightens the type and padding.

`icon` takes a leading glyph. Given with no children, the button is icon-only, a square, and **must** carry an `aria-label`; it throws without one, as does a `danger-solid` button with no words:

```tsx
<Button variant="ghost" icon={<CloseIcon />} aria-label="Close the drawer" />
```

All native `<button>` props pass through (`onClick`, `disabled`, `type`, …).

`block` makes the button as wide as what holds it, for the one action of a narrow form such as sign-in:

```tsx
<Button type="submit" variant="primary" block>Sign in</Button>
```

A press that goes to another page or place is a link, not a button: draw it with [`ButtonLink`](ButtonLink.md), which takes the same `variant`, `size`, `icon` and `block` and draws the same classes on an `<a href>`. Never write the `anser-btn` classes by hand on an anchor.
