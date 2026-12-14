import { Avatar } from '@anser/ui';

export const TeamMember = () => (
  <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <Avatar initials="SD" />
    <span style={{ display: 'flex', flexDirection: 'column' }}>
      <strong>Sean Doyle</strong>
      <span>sean@doyleplumbing.co.uk</span>
    </span>
  </span>
);

export const Sizes = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <Avatar initials="SD" size={28} />
    <Avatar initials="SD" />
    <Avatar initials="SD" size={44} />
  </div>
);
