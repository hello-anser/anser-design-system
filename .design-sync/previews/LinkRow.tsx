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
export const TitleOnly = () => <LinkRow href="#" title="Priya Shah" />;
