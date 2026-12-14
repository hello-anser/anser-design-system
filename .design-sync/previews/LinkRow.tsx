import { Badge, Card, LinkList, LinkRow } from '@anser/ui';

export const LatestCalls = () => (
  <Card tone="grey" title="Latest calls">
    <LinkList aria-label="Latest calls">
      <LinkRow
        href="#"
        title="Sarah Mitchell"
        note="Boiler not firing, wants someone out today if anyone is free"
        end={<Badge tone="booked" dot>Booked, Thu 9am</Badge>}
        meta="09:12"
      />
      <LinkRow href="#" title="Mark Evans" note="Covers Solihull?" end={<Badge tone="answered" dot>Answered</Badge>} meta="Mon" />
      <LinkRow href="#" title="07700 900218" end={<Badge tone="missed" dot>Missed</Badge>} meta="12 Dec, 08:47" />
    </LinkList>
  </Card>
);
export const NeedsYou = () => (
  <Card tone="grey" title="Needs you">
    <LinkList tone="raised">
      <LinkRow
        tone="raised"
        href="#"
        title="4 questions it could not answer"
        note="Answer once and it knows next time"
        action="Answer"
      />
      <LinkRow
        tone="raised"
        href="#"
        title="New Year hours not set"
        note="Callers on 1 January will hear your usual hours"
        action="Set"
      />
    </LinkList>
  </Card>
);
export const Stacked = () => (
  <div style={{ width: 320 }}>
    <LinkList aria-label="Call list">
      <LinkRow
        layout="stacked"
        href="#"
        aria-current="true"
        title="Rachel Doyle"
        meta="29 Aug, 09:15"
        note="No hot water, F1 on the boiler, would like someone today"
        end={<Badge tone="booked" dot>Booked</Badge>}
      />
      <LinkRow layout="stacked" href="#" title="Priya Shah" meta="29 Aug, 08:40" note="Water through the ceiling" end={<Badge tone="needs-you" dot>Handed over</Badge>} />
      <LinkRow layout="stacked" href="#" title="Withheld" meta="28 Aug, 19:02" note="No summary yet" end={<Badge tone="missed" dot>Missed</Badge>} />
    </LinkList>
  </div>
);
export const TitleOnly = () => <LinkRow href="#" title="Priya Shah" />;
export const Start = () => (
  <div style={{ width: 560 }}>
    <LinkList start aria-label="Wednesday 18 November">
      <LinkRow tone="raised" start="8:30" title="Rachel Doyle · Boiler repair" note="8:30 to 9:30 · B13 9DN" end="Booked on a call" />
      <LinkRow tone="raised" start="13:00" title="Tom Hughes · Radiators" note="13:00 to 14:00 · B27 6PL" end="Booking link" />
      <LinkRow tone="raised" start="15:30" title="Graham Lee · Boiler service" note="15:30 to 16:15" end={<Badge tone="quiet" dot>Cancelled</Badge>} />
    </LinkList>
  </div>
);
