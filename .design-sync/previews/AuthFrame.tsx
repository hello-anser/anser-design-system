import { AuthFrame, Button, Icon, Input, Steps } from '@anser/ui';

export const SignIn = () => (
  <AuthFrame
    headline="Welcome back."
    sub="Your calls, your bookings and your receptionist are waiting inside."
    foot="Anser is a trading name of TheABOOD Ltd, London."
    title="Sign in"
    lead="Use the email and password for your Anser account."
    footer={<p>New to Anser? <a href="#">Create an account</a>. It takes a few minutes.</p>}
  >
    <Input label="Email" type="email" defaultValue="sean@doyleplumbing.co.uk" />
    <Input
      label="Password"
      type="password"
      defaultValue="correct-horse"
      labelEnd={<a href="#">Forgot your password?</a>}
      end={<Button variant="ghost" type="button" aria-label="Show password">Show</Button>}
    />
    <Button variant="primary" block>Sign in</Button>
  </AuthFrame>
);

export const WithBack = () => (
  <AuthFrame
    headline="Back in within a minute."
    sub="We email you a link. Open it, choose a new password, and you are signed in."
    back={<a href="#">Back to sign in</a>}
    title="Forgot your password?"
    lead="Type the email for your Anser account and we will send you a link to choose a new one."
  >
    <Input label="Email" type="email" />
    <Button variant="primary" block>Send the link</Button>
  </AuthFrame>
);

export const WithGlyph = () => (
  <AuthFrame
    headline="One quick check."
    sub="We confirm your email so only you can open your account and hear your calls."
    foot="Anser is a trading name of TheABOOD Ltd, London."
    glyph={<Icon name="mail" size={30} />}
    title="Check your email"
    lead="Open the link we sent to confirm the address is yours, then you choose your plan."
  >
    <Button variant="neutral">Send it again</Button>
  </AuthFrame>
);

export const WithPoints = () => (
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
    <Input label="Business name" defaultValue="Doyle Plumbing & Heating" />
    <Button variant="primary" block>Create account</Button>
  </AuthFrame>
);
