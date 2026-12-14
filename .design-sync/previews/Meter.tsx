import { Card, Meter } from '@anser/ui';

export const Minutes = () => (
  <div style={{ width: 480 }}>
    <Card tone="grey" title="Minutes this month">
      <Meter label="Minutes used" value={250} max={400} figure="250" caption="of 400 used · resets 1 December" valueText="250 of 400" />
    </Card>
  </div>
);
export const PastTheAllowance = () => (
  <div style={{ width: 480 }}>
    <Meter label="Minutes used" value={460} max={400} figure="460" caption="of 400 used · resets 1 December" valueText="460 of 400" />
  </div>
);
