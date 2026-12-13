---
category: Layout
---

# AuthFrame

The frame of every signed-out page: an ink aside with the logo, a headline and a line under it, and the page's own panel beside it, 420px wide and centred. The aside is ink in both themes, so it always places the reversed logo. A rule separates the form from its way out (`footer`). A `glyph` above the title is drawn in a 64px tile on the Blue wash, in the link colour, and hidden from a screen reader; pass an `Icon` at the board's size. Below 860px the aside is a band with the logo alone.

```tsx
<AuthFrame
  headline="Welcome back."
  sub="Your calls, your bookings and your receptionist are waiting inside."
  foot="Anser is a trading name of TheABOOD Ltd, London."
  title="Sign in"
  lead="Use the email and password for your Anser account."
  footer={<p>New to Anser? <a href="/register">Create an account</a>. It takes a few minutes.</p>}
>
  <form method="post" action="/sign-in/submit">…</form>
</AuthFrame>
```

```tsx
<AuthFrame
  headline="One more step keeps your callers' details safe."
  back={<a href="/sign-in">Back</a>}
  title="Enter your code"
  lead="The six digits showing in your authenticator app for Anser."
>
  …
</AuthFrame>
```

```tsx
<AuthFrame
  headline="One quick check."
  sub="We confirm your email so only you can open your account and hear your calls."
  glyph={<Icon name="mail" size={30} />}
  title="Check your email"
  lead="Open the link we sent to confirm the address is yours, then you choose your plan."
>
  …
</AuthFrame>
```
