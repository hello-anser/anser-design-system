import { LinkList, LinkRow } from '@anser/ui';

export const Plain = () => (
  <LinkList aria-label="Latest calls">
    <LinkRow href="#" title="Mark Evans" note="Covers Solihull?" meta="19:05" />
    <LinkRow href="#" title="Priya Shah" note="Water through the ceiling" meta="16:12" />
  </LinkList>
);
export const Raised = () => (
  <LinkList tone="raised">
    <LinkRow tone="raised" href="#" title="Handover number not set" note="Calls cannot be put through to you" action="Set" />
    <LinkRow tone="raised" href="#" title="2 questions it could not answer" note="Answer once and it knows next time" action="Answer" />
  </LinkList>
);
export const Start = () => (
  <LinkList start aria-label="Thursday 19 November">
    <LinkRow tone="raised" start="9:00" title="Aisha Khan · Quote visit" note="9:00 to 9:30" end="Booking link" />
    <LinkRow tone="raised" start="10:30" title="Graham Lee · Boiler service" note="10:30 to 11:15" end="Booked on a call" />
  </LinkList>
);
