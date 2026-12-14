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
