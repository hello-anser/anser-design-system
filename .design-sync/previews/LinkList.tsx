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
