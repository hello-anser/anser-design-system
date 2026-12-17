import { Badge } from '@anser/ui';

export const Tones = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <Badge tone="booked" dot>Booked</Badge>
    <Badge tone="answered" dot>Answered</Badge>
    <Badge tone="missed" dot>Missed</Badge>
    <Badge tone="quiet">Coming soon</Badge>
    <Badge tone="needs-you">Needs you</Badge>
  </div>
);

export const CallList = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start' }}>
    <Badge tone="booked" dot>Booked, Wed 8:30am</Badge>
    <Badge tone="answered" dot>Question answered</Badge>
    <Badge tone="quiet" dot>Handed over</Badge>
    <Badge tone="quiet" dot>Message taken</Badge>
  </div>
);

export const InContext = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15 }}>
    <span style={{ fontWeight: 600 }}>Rachel Doyle</span>
    <span style={{ color: 'var(--a-text-secondary)', fontSize: 13 }}>22:41</span>
    <Badge tone="booked" dot>Booked, Wed 8:30am</Badge>
  </div>
);

export const Sizes = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <Badge tone="needs-you">Needs you</Badge>
    <span style={{ fontSize: 15, fontWeight: 600 }}>Callout fee</span>
    <Badge tone="needs-you" size="sm">Needs you</Badge>
  </div>
);
