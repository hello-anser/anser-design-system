import { SidebarMeter } from '@anser/ui';

export const Minutes = () => (
  <div style={{ width: 216 }}>
    <SidebarMeter label="Minutes" value={250} max={400} valueText="250 of 400" note="Resets 1 Dec" />
  </div>
);
export const PastTheAllowance = () => (
  <div style={{ width: 216 }}>
    <SidebarMeter label="Minutes" value={460} max={400} valueText="460 of 400" note="Resets 1 Dec" />
  </div>
);
