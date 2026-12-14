import { ButtonLink } from '@anser/ui';

export const CallActions = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <ButtonLink variant="primary" href="tel:+441214960123">Ring Sarah back</ButtonLink>
    <ButtonLink variant="neutral" href="#call-recording">Hear the call</ButtonLink>
  </div>
);

export const Variants = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <ButtonLink variant="primary" href="/app/getting-live">Finish getting live</ButtonLink>
    <ButtonLink variant="neutral" href="/app/calls/export">Export</ButtonLink>
    <ButtonLink variant="ghost" href="/app/settings/calendar">Connect a calendar</ButtonLink>
  </div>
);

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <ButtonLink variant="primary" size="md" href="/app/phone#numbers">Get your Anser number</ButtonLink>
    <ButtonLink variant="primary" size="sm" href="/app/phone#numbers">Get your Anser number</ButtonLink>
  </div>
);

export const Block = () => (
  <div style={{ width: 320 }}>
    <ButtonLink variant="primary" block href="/sign-in">Sign in</ButtonLink>
  </div>
);
