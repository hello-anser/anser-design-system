---
category: Layout
---

# AuthFrame

The frame of every signed-out page: an ink aside with the logo, a headline and a line under it, and the page's own panel beside it, 420px wide and centred. The aside is ink in both themes, so it always places the reversed logo. A rule separates the form from its way out (`footer`). A `glyph` above the title is drawn in a 64px tile on the Blue wash, in the link colour, and hidden from a screen reader; pass an `Icon` at the board's size. In place of the line under the headline, `points` lists what the page promises, as the SignUp board does: each a title over a line beside a tick in a 28px Anser Blue circle, the ticks hidden from a screen reader. `steps` (a `Steps`) are drawn first in the panel, across its whole width, above the back link, the glyph and the title. Every link in the frame takes the link colour except a link worn as a button (`.anser-btn`), which keeps the button's. Below 860px the aside is a band with the logo alone.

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

```tsx
<AuthFrame
  headline="Every call answered, even when you can’t."
  points={[
    { title: 'Knows your business from day one', line: 'It reads your website, so it can answer your callers’ questions straight away.' },
    { title: 'Keep your own number', line: 'Your phone passes calls to Anser when you choose: always, when you are busy, or out of hours.' },
    { title: 'No contract', line: 'Pay monthly or yearly, with a 30-day money-back guarantee.' },
  ]}
  foot="Anser is a trading name of TheABOOD Ltd, London."
  steps={<Steps label="Sign-up steps" steps={['Your details', 'Your plan', 'Payment', 'Ready']} current={1} />}
  title="Create your account"
  lead="A few details first. You choose a plan and pay on the next steps."
>
  …
</AuthFrame>
```
