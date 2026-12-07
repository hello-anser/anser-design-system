import { OptionCardGroup } from '@anser/ui';

export const RingTime = () => (
  <div style={{ maxWidth: 520 }}>
    <OptionCardGroup
      label="Ring time before Anser answers"
      columns={3}
      defaultValue="20"
      options={[
        { label: '15 seconds', value: '15' },
        { label: '20 seconds', value: '20' },
        { label: '30 seconds', value: '30' },
      ]}
    />
  </div>
);
