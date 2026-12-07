import { Button, StateCard } from '@anser/ui';

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);

export const Empty = () => (
  <StateCard
    variant="empty"
    icon={<PhoneIcon />}
    title="No calls yet"
    actions={<Button variant="primary">Ring your number</Button>}
  >
    Nothing has come in since you switched on. Ring your own number to check it is forwarding.
  </StateCard>
);

export const Failed = () => (
  <StateCard
    variant="failed"
    status="Handover failed"
    title="We could not reach you"
    actions={[
      <Button key="check" variant="neutral">
        Check the number
      </Button>,
      <a key="call" href="#calls">
        See the call
      </a>,
    ]}
  >
    We could not reach you at 07700 900461, so the caller was told you would ring back. Check the number on your
    handover settings.
  </StateCard>
);

export const SideBySide = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 24 }}>
    <Empty />
    <Failed />
  </div>
);
