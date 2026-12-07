import { Card, Meter } from '@anser/ui';

export const Minutes = () => (
  <div style={{ width: 480 }}>
    <Card tone="grey" title="Minutes · Solo">
      <Meter label="Minutes used" value={312} max={500} figure="312" caption="of 500 used · resets 1 December" valueText="312 of 500" />
    </Card>
  </div>
);
export const PastTheAllowance = () => (
  <div style={{ width: 480 }}>
    <Meter label="Minutes used" value={540} max={500} figure="540" caption="of 500 used · resets 1 December" valueText="540 of 500" />
  </div>
);
