import type { CSSProperties } from 'react';
import { LinkTable } from '@anser/ui';
import type { LinkTableColumn } from '@anser/ui';

const frame: CSSProperties = {
  borderRadius: 'var(--anser-radius-lg)',
  boxShadow: 'inset 0 0 0 1px var(--a-border)',
  overflow: 'hidden',
};

const callers: LinkTableColumn[] = [
  { label: 'Name', width: '2fr', tone: 'title' },
  { label: 'Number', width: '1.4fr', figures: true },
  { label: 'Last call', width: '1fr', tone: 'secondary' },
  { label: 'Calls', width: '0.7fr', figures: true },
  { label: 'Bookings', width: '0.8fr', figures: true },
];

export const Callers = () => (
  <div style={frame}>
    <LinkTable
      columns={callers}
      rows={[
        { key: 'c1', href: '#', 'aria-current': 'true', cells: ['Rachel Doyle', '07700 900461', 'Today', '3', '2'] },
        { key: 'c2', href: '#', cells: ['Mark Evans', '07700 900112', 'Today', '1', '0'] },
        { key: 'c3', href: '#', cells: ['Janet Price', '07700 900825', 'Mon', '4', '3'] },
        { key: 'c4', href: '#', cells: ['Graham Lee', '07700 900951', '12 Nov', '2', '1'] },
      ]}
    />
  </div>
);
export const NoChosenRow = () => (
  <div style={frame}>
    <LinkTable
      columns={callers}
      rows={[
        { key: 'c5', href: '#', cells: ['No name yet', '0121 496 0123', '—', '0', '0'] },
        { key: 'c6', href: '#', cells: ['Aisha Khan', '07700 900604', 'Sat', '1', '1'] },
      ]}
    />
  </div>
);
