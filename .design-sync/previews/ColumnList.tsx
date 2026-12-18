import type { CSSProperties } from 'react';
import { Badge, ColumnList } from '@anser/ui';

const card: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  padding: 24,
  borderRadius: 'var(--anser-radius-lg)',
  boxShadow: 'inset 0 0 0 1px var(--a-border)',
};

const invoiceColumns = [
  { width: '90px', tone: 'secondary' as const },
  { width: '1fr' },
  { width: 'auto', tone: 'strong' as const, figures: true },
  { width: 'auto' },
];

export const Invoices = () => (
  <div style={card}>
    <ColumnList
      aria-label="Invoices"
      columns={invoiceColumns}
      rows={[
        { key: 'in_0100', cells: ['12 Nov 2026', 'Invoice ANSER-0100', '£49.00', <a href="#" aria-label="Invoice ANSER-0100, PDF">PDF</a>] },
        { key: 'in_0099', cells: ['12 Oct 2026', 'Invoice ANSER-0099', '£49.00', <a href="#" aria-label="Invoice ANSER-0099, PDF">PDF</a>] },
        { key: 'in_0098', cells: ['12 Sept 2026', 'Invoice ANSER-0098', '£49.00', <a href="#" aria-label="Invoice ANSER-0098, PDF">PDF</a>] },
      ]}
    />
  </div>
);

export const WithAStatus = () => (
  <div style={card}>
    <ColumnList
      aria-label="Invoices"
      columns={invoiceColumns}
      rows={[
        {
          key: 'in_0101',
          cells: ['12 Dec 2026', <>Invoice ANSER-0101 <Badge tone="needs-you">Due</Badge></>, '£141.50', <a href="#" aria-label="Invoice ANSER-0101, PDF">PDF</a>],
        },
        { key: 'in_0100', cells: ['12 Nov 2026', 'Invoice', '£49.00', null] },
      ]}
    />
  </div>
);

export const OneWithNoPdf = () => (
  <div style={card}>
    <ColumnList
      aria-label="Invoices"
      columns={invoiceColumns}
      rows={[
        { key: 'in_0102', cells: ['12 Dec 2026', 'Invoice ANSER-0102', '£12,480.00', <a href="#" aria-label="Invoice ANSER-0102, PDF">PDF</a>] },
        { key: 'in_0101', cells: ['20 Nov 2026', 'Invoice ANSER-0101', '£49.00', null] },
        { key: 'in_0100', cells: ['12 Nov 2026', 'Invoice ANSER-0100', '£49.00', <a href="#" aria-label="Invoice ANSER-0100, PDF">PDF</a>] },
      ]}
    />
  </div>
);
