import { ButtonLink, StatusDot } from '@anser/ui';

export const Tones = () => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    <StatusDot />
    <StatusDot tone="missed" />
  </div>
);
export const InTheLiveChip = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    <ButtonLink href="/app/phone">
      <StatusDot />
      Live · answers after 10 seconds
    </ButtonLink>
    <ButtonLink href="/app/billing">
      <StatusDot tone="missed" />
      Calls go to your phone
    </ButtonLink>
  </div>
);
