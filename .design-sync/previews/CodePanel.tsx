import { Button, CodePanel } from '@anser/ui';

export const GettingLive = () => (
  <div style={{ maxWidth: 520 }}>
    <CodePanel
      label="Dial this once from your mobile"
      code="**61*01214960123**10#"
      actions={
        <>
          <Button variant="neutral" size="sm">Copy</Button>
          <Button variant="neutral" size="sm">Scan it</Button>
        </>
      }
    >
      Your phone rings for 10 seconds first, then Anser answers.
    </CodePanel>
  </div>
);

export const NoCode = () => (
  <div style={{ maxWidth: 520 }}>
    <CodePanel label="This one has no code">
      Your phone system sends calls on outside your opening hours. Your provider sets it, so ask them to divert to 0121 496 0123.
    </CodePanel>
  </div>
);

export const PhonePage = () => (
  <div style={{ maxWidth: 342 }}>
    <CodePanel
      size="lg"
      label="Your code"
      code="**61*01214960123**10#"
      actions={<Button variant="primary" block>Copy the code</Button>}
    />
  </div>
);
