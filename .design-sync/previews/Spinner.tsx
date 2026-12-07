import { Spinner } from '@anser/ui';

export const Waiting = () => (
  <span style={{ display: 'inline-flex', gap: 12, alignItems: 'center' }}>
    <Spinner />
    Waiting for your test call
  </span>
);
export const Small = () => (
  <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
    <Spinner size="sm" />
    Waiting for your call
  </span>
);
