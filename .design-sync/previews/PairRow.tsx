import type { CSSProperties } from 'react';
import { Badge, Button, PairList, PairRow } from '@anser/ui';

const card: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  padding: 24,
  borderRadius: 'var(--anser-radius-lg)',
  boxShadow: 'inset 0 0 0 1px var(--a-border)',
};

export const BusinessHours = () => (
  <div style={card}>
    <PairList>
      <PairRow label="Monday" value="8:00 to 18:00" valueTone="text" tabular />
      <PairRow label="Friday" value="8:00 to 17:00" valueTone="text" tabular />
      <PairRow label="Saturday" value="9:00 to 13:00" valueTone="text" tabular />
      <PairRow label="Sunday" value="Closed" />
    </PairList>
  </div>
);

export const Closures = () => (
  <div style={card}>
    <PairList>
      <PairRow
        as="form"
        method="post"
        action="/app/phone/closures"
        label="Fri 25 Dec"
        value="Closed all day"
        end={
          <Button type="submit" variant="ghost" size="sm" aria-label="Remove the closure on Fri 25 Dec">
            Remove
          </Button>
        }
      >
        <input type="hidden" name="from" value="2026-12-25" />
      </PairRow>
      <PairRow
        as="form"
        method="post"
        action="/app/phone/closures"
        label="Thu 31 Dec"
        value="Open 10:00 to 14:00"
        end={
          <Button type="submit" variant="ghost" size="sm" aria-label="Remove the closure on Thu 31 Dec">
            Remove
          </Button>
        }
      >
        <input type="hidden" name="from" value="2026-12-31" />
      </PairRow>
    </PairList>
  </div>
);

export const JobTypes = () => (
  <div style={card}>
    <PairList>
      <PairRow size={44} label="Boiler service" value="1 hour" tabular end={<Button variant="ghost" size="sm">Remove</Button>} />
      <PairRow
        size={44}
        label="Bathroom survey"
        value="1 hour 30 minutes"
        tabular
        end={<Button variant="ghost" size="sm">Remove</Button>}
        note={<Badge tone="quiet">Not offered on calls yet</Badge>}
      />
    </PairList>
  </div>
);
