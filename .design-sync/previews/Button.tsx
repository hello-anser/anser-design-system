import { Button } from '@anser/ui';

export const Variants = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <Button variant="primary">Save changes</Button>
    <Button variant="neutral">Cancel</Button>
    <Button variant="ghost">See every call</Button>
  </div>
);

export const Deleting = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
    <Button variant="danger">Delete this caller</Button>
    <Button variant="danger-solid">Yes, delete it</Button>
  </div>
);

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Button variant="neutral" size="md">Ring back</Button>
    <Button variant="neutral" size="sm">Ring back</Button>
  </div>
);

export const IconOnly = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Button variant="ghost" icon={<span>✕</span>} aria-label="Close the drawer" />
    <Button variant="neutral" icon={<span>↻</span>}>Read the website again</Button>
  </div>
);

export const Disabled = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <Button variant="primary" disabled>Save changes</Button>
    <Button variant="neutral" disabled>Cancel</Button>
  </div>
);
