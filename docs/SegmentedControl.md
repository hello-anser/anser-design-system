---
category: Forms
---

# SegmentedControl

A row of pill buttons for choosing exactly one of a few modes — answering modes, date ranges, voice options. The active pill goes navy (the neutral button colours), never amber: amber stays reserved for the screen's one primary action.

```tsx
<SegmentedControl
  options={[
    { label: '24/7', value: 'always' },
    { label: 'Out of hours', value: 'out-of-hours' },
    { label: 'After no answer', value: 'no-answer' },
    { label: 'When busy', value: 'busy' },
  ]}
  defaultValue="out-of-hours"
  onChange={(mode) => saveAnsweringMode(mode)}
/>
```

Use `value` for controlled selection, `defaultValue` for uncontrolled. `size="sm"` tightens the pills for toolbars and inline range pickers:

```tsx
<SegmentedControl
  size="sm"
  options={[
    { label: 'Today', value: 'today' },
    { label: '7 days', value: '7d' },
    { label: '30 days', value: '30d' },
  ]}
  value="7d"
/>
```

`size="lg"` is the one choice at the head of a page, as the plan page's monthly or yearly switch: 44px pills at 14.5px in one outlined track.

```tsx
<SegmentedControl
  size="lg"
  options={[
    { label: 'Pay monthly', value: 'month' },
    { label: 'Pay yearly, and pay less', value: 'year' },
  ]}
  value="month"
/>
```

Give it a `name` and it is a radio group a plain form posts with no script: each pill holds a visually hidden radio, the arrow keys move between pills, and the pills sit in a `fieldset` with `label` as its legend and `hint` under them. The chosen pill is drawn from the checked radio, so a form that resets its fields moves the pill too. Without a `name`, `label` and `hint` are not drawn and the pills are buttons that post nothing.

```tsx
<SegmentedControl
  name="window"
  label="Hand over"
  hint="Read against your opening hours."
  options={[
    { label: 'Any time', value: 'any' },
    { label: 'In your hours', value: 'in_hours' },
    { label: 'Out of hours', value: 'out_of_hours' },
  ]}
  defaultValue="in_hours"
/>
```
