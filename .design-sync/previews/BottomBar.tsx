import { BottomBar, BottomBarItem, BottomBarMore, SidebarAccount, SidebarItem, SidebarSection } from '@anser/ui';

const Glyph = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const HOME = 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z';
const CALLS = 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z';
const BOOKINGS = 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 2v4M16 2v4';

export const Phone = () => (
  <div style={{ position: 'relative', width: 390, height: 220, transform: 'translateZ(0)' }}>
    <BottomBar>
      <BottomBarItem href="#" icon={<Glyph d={HOME} />}>Home</BottomBarItem>
      <BottomBarItem href="#" icon={<Glyph d={CALLS} />} active>Calls</BottomBarItem>
      <BottomBarItem href="#" icon={<Glyph d={BOOKINGS} />}>Bookings</BottomBarItem>
      <BottomBarMore>
        <SidebarSection label="Your receptionist">
          <SidebarItem href="#">Set-up</SidebarItem>
          <SidebarItem href="#">Knowledge</SidebarItem>
        </SidebarSection>
        <SidebarAccount initials="SD" name="Doyle Plumbing & Heating" detail="Sean Doyle · Owner" />
      </BottomBarMore>
    </BottomBar>
  </div>
);
