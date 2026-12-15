import type { CSSProperties } from 'react';
import { Badge, Fact, FactList } from '@anser/ui';

const card: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  maxWidth: 420,
  padding: 24,
  borderRadius: 'var(--anser-radius-lg)',
  background: 'var(--a-surface-raised)',
  boxShadow: 'inset 0 0 0 1px var(--a-border)',
};

export const BusinessDetails = () => (
  <div style={card}>
    <FactList aria-label="Business details">
      <Fact label="Service area">Leeds, Bradford, Wakefield</Fact>
      <Fact label="Opening hours">Monday to Friday, 8am to 6pm</Fact>
      <Fact label="Callout fee">£60, taken off the job if you go ahead</Fact>
      <Fact label="Gas emergency" tag="Fixed" source="Set by Anser for every gas business">
        Great Britain · <span className="anser-mono">0800 111 999</span>
      </Fact>
    </FactList>
  </div>
);

export const ToCheck = () => (
  <div style={card}>
    <FactList>
      <Fact label="Opening hours" source="Not found on your website: check this">
        Monday to Friday, 8am to 6pm
      </Fact>
      <Fact label="Callout fee" source="Not found on your website: check this">
        Ask us about our callout fee
      </Fact>
      <Fact label="Taking a booking">Takes a name, a number and the job, and books a visit</Fact>
    </FactList>
  </div>
);

export const Chips = () => (
  <div style={card}>
    <FactList>
      <Fact label="Services">
        <span style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <Badge>Boiler servicing</Badge>
          <Badge>Leak repairs</Badge>
          <Badge>Bathroom refits</Badge>
        </span>
      </Fact>
      <Fact label="Escalation number">
        <span className="anser-mono">07700 900123</span>
      </Fact>
    </FactList>
  </div>
);

export const Tags = () => (
  <div style={card}>
    <FactList>
      <Fact label="Gas emergency" tag="Fixed" source="Set by Anser for every gas business">
        Great Britain · <span className="anser-mono">0800 111 999</span>
      </Fact>
      <Fact label="Opening hours" tag="Checked">Monday to Friday, 8am to 6pm</Fact>
      <Fact label="Callout fee" tag={<Badge tone="needs-you">Needs you</Badge>} source="Not found on your website: check this">
        Ask us about our callout fee
      </Fact>
    </FactList>
  </div>
);
