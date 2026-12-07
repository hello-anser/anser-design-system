import { SidebarMeter } from '@anser/ui';

export const Minutes = () => (
  <div style={{ width: 216 }}>
    <SidebarMeter label="Minutes" value={312} max={500} valueText="312 of 500" note="Solo plan · resets 1 Dec" />
  </div>
);
export const PastTheAllowance = () => (
  <div style={{ width: 216 }}>
    <SidebarMeter label="Minutes" value={540} max={500} valueText="540 of 500" note="Solo plan · resets 1 Dec" />
  </div>
);
