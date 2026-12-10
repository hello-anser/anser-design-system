import { Icon } from '@anser/ui';

const NAMES = ['mail', 'clock', 'message', 'check', 'shield-check', 'lock', 'arrow-right'] as const;

export const Set = () => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    {NAMES.map((name) => (
      <Icon key={name} name={name} size={24} label={name} />
    ))}
  </div>
);
export const BesideALine = () => (
  <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center' }}>
    <Icon name="clock" tone="muted" />
    The link works once, for 24 hours.
  </span>
);
export const Tones = () => (
  <div style={{ display: 'flex', gap: 16 }}>
    <Icon name="check" tone="positive" />
    <Icon name="check" tone="link" />
    <Icon name="shield-check" tone="positive" size={22} />
    <Icon name="lock" tone="muted" size={24} />
  </div>
);
