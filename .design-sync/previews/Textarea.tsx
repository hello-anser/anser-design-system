import { Textarea } from '@anser/ui';

export const ClientNotes = () => (
  <div style={{ width: 380 }}>
    <Textarea
      label="Notes"
      rows={3}
      defaultValue="Worcester Bosch combi, fitted 2019. Side gate, not the front door."
    />
  </div>
);

export const WithHint = () => (
  <div style={{ width: 380 }}>
    <Textarea
      label="What it does"
      rows={5}
      placeholder="Say we work Saturday mornings and offer to book one"
      hint="What your receptionist should say or do."
    />
  </div>
);

export const ErrorState = () => (
  <div style={{ width: 380 }}>
    <Textarea
      label="Who gets the monthly invoice"
      rows={3}
      defaultValue="accounts@smithsplumbing"
      error="accounts@smithsplumbing is not an email address."
    />
  </div>
);

export const Disabled = () => (
  <div style={{ width: 380 }}>
    <Textarea
      label="Addresses, one on each line"
      rows={3}
      defaultValue={'reception@marlowdental.example\npriya@marlowdental.example'}
      disabled
    />
  </div>
);
