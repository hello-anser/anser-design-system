import { Icon } from '@anser/ui';

const NAMES = [
  'mail',
  'clock',
  'message',
  'check',
  'shield-check',
  'lock',
  'arrow-right',
  'book',
  'calendar',
  'phone-forward',
  'chat',
  'person',
  'home',
  'phone',
  'people',
  'bubble',
  'checklist',
  'sliders',
  'card',
  'gear',
  'chevron-right',
  'alert',
  'copy',
  'qr',
  'headset',
  'building',
  'screen',
  'pulse',
  'toggle',
  'chevron-left',
  'voices',
] as const;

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
    <Icon name="check" tone="info" />
    <Icon name="shield-check" tone="positive" size={22} />
    <Icon name="lock" tone="muted" size={24} />
  </div>
);
export const InATile = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    {(['book', 'calendar', 'phone-forward', 'chat', 'mail', 'person'] as const).map((name) => (
      <span
        key={name}
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: 'var(--a-surface-sunken)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={name} size={22} />
      </span>
    ))}
  </div>
);
export const InTheRail = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    {(['home', 'phone', 'calendar', 'people', 'bubble', 'book', 'checklist', 'sliders', 'clock', 'card', 'gear'] as const).map(
      (name) => (
        <Icon key={name} name={name} size={20} strokeWidth={1.75} />
      ),
    )}
  </div>
);
export const OnGettingLive = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    {(['copy', 'qr', 'headset'] as const).map((name) => (
      <Icon key={name} name={name} size={18} />
    ))}
  </div>
);
export const InTheStaffRail = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    {(['building', 'screen', 'pulse', 'toggle', 'people'] as const).map((name) => (
      <Icon key={name} name={name} size={20} strokeWidth={1.75} />
    ))}
  </div>
);
