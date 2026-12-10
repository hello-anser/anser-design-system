import { SegmentedControl } from '@anser/ui';

export const AnsweringMode = () => (
  <SegmentedControl
    options={[
      { label: '24/7', value: 'always' },
      { label: 'Out of hours', value: 'out-of-hours' },
      { label: 'After no answer', value: 'no-answer' },
      { label: 'When busy', value: 'busy' },
    ]}
    defaultValue="out-of-hours"
  />
);

export const DateRangeSmall = () => (
  <SegmentedControl
    size="sm"
    options={[
      { label: 'Today', value: 'today' },
      { label: '7 days', value: '7d' },
      { label: '30 days', value: '30d' },
    ]}
    defaultValue="7d"
  />
);

export const PlanSwitchLarge = () => (
  <SegmentedControl
    size="lg"
    options={[
      { label: 'Pay monthly', value: 'month' },
      { label: 'Pay yearly, and pay less', value: 'year' },
    ]}
    defaultValue="month"
  />
);

export const NamedInAForm = () => (
  <form>
    <SegmentedControl
      name="window"
      label="Hand over"
      hint="Read against your opening hours. Outside it, the receptionist takes a message."
      options={[
        { label: 'Any time', value: 'any' },
        { label: 'In your hours', value: 'in_hours' },
        { label: 'Out of hours', value: 'out_of_hours' },
      ]}
      defaultValue="in_hours"
    />
  </form>
);
