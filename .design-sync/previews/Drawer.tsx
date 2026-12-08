import { Button, Drawer, Select, Switch } from '@anser/ui';

export const AngryCaller = () => (
  <Drawer
    open
    title="Angry caller"
    description="How your receptionist handles a caller who is angry or upset."
    footer={
      <>
        <Button variant="neutral">Cancel</Button>
        <Button variant="primary">Save</Button>
      </>
    }
  >
    <Switch label="Rule active" checked />
    <Select
      label="With an angry caller"
      defaultValue="calm"
      options={[
        { value: 'calm', label: 'Stays calm and listens' },
        { value: 'sorry', label: 'Says sorry, then takes the details' },
      ]}
    />
  </Drawer>
);
