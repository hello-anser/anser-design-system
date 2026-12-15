import type { CSSProperties } from 'react';
import { Definition, DefinitionList } from '@anser/ui';

const card: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  maxWidth: 520,
  padding: 24,
  borderRadius: 'var(--anser-radius-lg)',
  background: 'var(--a-surface-raised)',
  boxShadow: 'inset 0 0 0 1px var(--a-border)',
};

export const PlanList = () => (
  <div style={card}>
    <DefinitionList rowGap={8}>
      <Definition label="Extra minutes">On. 100 more at £29 if you run out, so it never stops answering</Definition>
      <Definition label="Lines">1 call at a time</Definition>
    </DefinitionList>
  </div>
);

export const CallFacts = () => (
  <div style={card}>
    <DefinitionList labelWidth={120} size={17}>
      <Definition label="Reason">No hot water, boiler locked out with an F1 code</Definition>
      <Definition label="Address">14 Alcester Road, B13</Definition>
      <Definition label="Number" tabular>
        07700 900461
      </Definition>
      <Definition label="Booked">Wednesday 8:30am, first call · invite sent</Definition>
    </DefinitionList>
  </div>
);

export const CallDetails = () => (
  <div style={card}>
    <DefinitionList rowGap={8} columnGap={12}>
      <Definition label="Rang" tabular>
        0121 496 0123
      </Definition>
      <Definition label="Answered">Out of hours</Definition>
      <Definition label="Ended by">Rachel</Definition>
      <Definition label="Recording">Kept for 30 days</Definition>
    </DefinitionList>
  </div>
);

export const HowItBooks = () => (
  <div style={card}>
    <DefinitionList fit="value">
      <Definition label="Bookable hours">Mon to Fri, 8am to 5pm</Definition>
      <Definition label="Notice needed">2 hours</Definition>
      <Definition label="Gap between jobs">30 minutes</Definition>
      <Definition label="Furthest ahead">4 weeks</Definition>
    </DefinitionList>
  </div>
);

export const Fine = () => (
  <div style={card}>
    <DefinitionList size={13} labelWidth={96}>
      <Definition label="Mobile" tabular>
        07700 900461
      </Definition>
      <Definition label="Email">rachel.doyle@example.com</Definition>
    </DefinitionList>
  </div>
);
