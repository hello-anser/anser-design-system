---
category: Actions
---

# ButtonLink

A link drawn as a button: an `<a href>` wearing exactly the classes [`Button`](Button.md) draws for the same `variant`, `size`, `icon` and `block`, with no underline. Use it where pressing **goes somewhere**, another page or a place on this one; use `Button` where pressing **does something here**. The one-blue-button-a-section rule counts both.

```tsx
<ButtonLink variant="primary" href="tel:+441214960123" data-ring-back="">Ring Sarah back</ButtonLink>
<ButtonLink href="#call-recording">Hear the call</ButtonLink>
<ButtonLink variant="primary" size="sm" href="/app/phone#numbers">Get your Anser number</ButtonLink>
```

`href` is required. Every other anchor attribute passes through (`data-…`, `aria-…`, `target`, `rel`), and a `className` is kept after the button classes. An icon-only link is the 44px square and **must** carry an `aria-label`; it throws without one, as `Button` does, and so does a `danger-solid` link with no words:

```tsx
<ButtonLink variant="ghost" href="/app" icon={<BackIcon />} aria-label="Back to Home" />
```

`block` makes it as wide as what holds it:

```tsx
<ButtonLink variant="primary" block href="/sign-in">Sign in</ButtonLink>
```
