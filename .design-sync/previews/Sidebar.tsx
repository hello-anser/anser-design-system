import type { CSSProperties, ReactNode } from 'react';
import { Badge, Button, Sidebar, SidebarAccount, SidebarItem, SidebarSection } from '@anser/ui';

/* 20px stroke glyphs on currentColor, as the canvas's Sidebar board draws them. */
const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const HOME = 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z';
const CALLS = 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z';
const BOOKINGS = 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 2v4M16 2v4';
const SETUP = 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z';
const KNOWLEDGE = 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11';
const PHONE = 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2';
const BILLING = 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4';
const CUSTOMERS = 'M4 20V6a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v14M14 10h5a1 1 0 0 1 1 1v9M3 20h18M8 9h2M8 13h2M8 17h2';
const SWITCHES = 'M8 7h8a4 4 0 0 1 0 8H8a4 4 0 0 1 0-8zM16 11h.01M5 19h14';
const LOCK = 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z';

const frame: CSSProperties = {
  height: 720,
  display: 'flex',
  background: 'var(--a-surface)',
  borderRadius: 'var(--anser-radius-lg)',
  boxShadow: 'inset 0 0 0 1px var(--a-border)',
  overflow: 'hidden',
};

const SignOut = () => (
  <form method="post" action="/sign-out">
    <Button type="submit" variant="ghost" size="sm">
      Sign out
    </Button>
  </form>
);

const Customer = ({ collapsed = false, children }: { collapsed?: boolean; children?: ReactNode }) => (
  <div style={frame}>
    <Sidebar
      collapsed={collapsed}
      onCollapsedChange={() => {}}
      footer={
        <SidebarAccount
          initials="SD"
          name="Doyle Plumbing & Heating"
          detail="Sean Doyle · Owner"
          action={<SignOut />}
        />
      }
    >
      <SidebarItem icon={<Icon d={HOME} />} href="#home" active title={collapsed ? 'Home' : undefined}>
        Home
      </SidebarItem>
      <SidebarItem icon={<Icon d={CALLS} />} href="#calls" badge={<Badge tone="answered">3</Badge>} title={collapsed ? 'Calls' : undefined}>
        Calls
      </SidebarItem>
      <SidebarItem icon={<Icon d={BOOKINGS} />} href="#bookings" title={collapsed ? 'Bookings' : undefined}>
        Bookings
      </SidebarItem>
      <SidebarSection label="Your receptionist">
        <SidebarItem icon={<Icon d={SETUP} />} href="#setup" title={collapsed ? 'Set-up' : undefined}>
          Set-up
        </SidebarItem>
        <SidebarItem icon={<Icon d={KNOWLEDGE} />} href="#knowledge" title={collapsed ? 'Knowledge' : undefined}>
          Knowledge
        </SidebarItem>
      </SidebarSection>
      <SidebarSection label="Business">
        <SidebarItem icon={<Icon d={PHONE} />} href="#phone" title={collapsed ? 'Phone and hours' : undefined}>
          Phone and hours
        </SidebarItem>
        <SidebarItem icon={<Icon d={BILLING} />} href="#billing" title={collapsed ? 'Billing' : undefined}>
          Billing
        </SidebarItem>
      </SidebarSection>
    </Sidebar>
    <div style={{ flex: 1, minWidth: 96 }}>{children}</div>
  </div>
);

export const Open = () => <Customer />;

export const Folded = () => <Customer collapsed />;

export const FixtureData = () => (
  <div style={{ ...frame, height: 360 }}>
    <Sidebar
      footer={
        <SidebarAccount
          initials="DR"
          name="Ridgeway Plumbing & Heating"
          detail="Dave Ridgeway · Business owner"
          badge={<Badge tone="needs-you">Fixture data</Badge>}
        />
      }
    >
      <SidebarItem icon={<Icon d={HOME} />} href="#home" active>
        Home
      </SidebarItem>
    </Sidebar>
    <div style={{ flex: 1, minWidth: 96 }} />
  </div>
);

export const Staff = () => (
  <div style={{ ...frame, height: 520 }}>
    <Sidebar
      tone="staff"
      onCollapsedChange={() => {}}
      footer={<SidebarAccount initials="AA" name="Ali Abood" detail="Superadmin" action={<SignOut />} />}
    >
      <SidebarItem icon={<Icon d={CUSTOMERS} />} href="#customers" active>
        Customers
      </SidebarItem>
      <SidebarSection label="Superadmin only" icon={<Icon d={LOCK} />}>
        <SidebarItem icon={<Icon d={SWITCHES} />} href="#switches">
          Switches
        </SidebarItem>
      </SidebarSection>
    </Sidebar>
    <div style={{ flex: 1, minWidth: 96 }} />
  </div>
);
