import { Menu, MenuItem } from '@anser/ui';

export const NumberActions = () => (
  <div style={{ height: 300, display: 'flex', justifyContent: 'flex-end' }}>
    <Menu label="Actions for 0121 496 0123" heading="Actions" defaultOpen>
      <MenuItem>Change who answers</MenuItem>
      <MenuItem>Copy number</MenuItem>
      <MenuItem>Rename</MenuItem>
      <MenuItem>Detach from your receptionist</MenuItem>
      <MenuItem tone="danger">Delete phone number</MenuItem>
    </Menu>
  </div>
);

export const Closed = () => (
  <Menu label="Actions for 0121 496 0123">
    <MenuItem>Copy number</MenuItem>
  </Menu>
);

export const StartAligned = () => (
  <div style={{ height: 200 }}>
    <Menu label="Actions for the 25 December closure" defaultOpen align="start">
      <MenuItem>Copy the dates</MenuItem>
      <MenuItem tone="danger">Remove closure</MenuItem>
    </Menu>
  </div>
);
