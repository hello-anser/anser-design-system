import { useState } from 'react';

export interface SegmentedControlProps {
  /** The pills, in display order. `value` is the identity, `label` is what the user reads. */
  options: Array<{ label: string; value: string }>;
  /** Controlled selected value. When set, the component follows this prop and `defaultValue` is ignored. */
  value?: string;
  /** Initial selected value for uncontrolled use. */
  defaultValue?: string;
  /** Called with the picked option's `value`. Optional — the control renders fine without it. */
  onChange?: (value: string) => void;
  /**
   * Pill height. `md` is the default; `sm` for toolbars and inline range
   * pickers; `lg` is the SignUpPlan board's monthly or yearly switch, 44px
   * pills at 14.5px in one outlined track, for the one choice at the head of a
   * page.
   */
  size?: 'sm' | 'md' | 'lg';
  /**
   * The form field's name. With it, the pills are a radio group a plain form
   * posts with no script: each pill holds a visually hidden
   * `<input type="radio" name={name}>`, the arrow keys move between them, and
   * the group is a `fieldset` with `label` as its legend and `hint` under it.
   * Without it, the pills are buttons and post nothing.
   */
  name?: string;
  /** The field's label, the fieldset's legend. Read only with `name`. */
  label?: string;
  /** Helper text under the pills, as `Select` draws its hint. Read only with `name`. */
  hint?: string;
  /** Extra class on the root element. */
  className?: string;
}

/**
 * A row of pills for choosing exactly one of a few modes. The active pill is
 * navy (neutral), never amber — amber stays reserved for the screen's primary
 * action. Given a `name`, it is a radio group a form posts with no script.
 */
export function SegmentedControl({
  options,
  value,
  defaultValue,
  onChange,
  size = 'md',
  name,
  label,
  hint,
  className,
}: SegmentedControlProps) {
  const [internal, setInternal] = useState<string | undefined>(defaultValue);
  const selected = value !== undefined ? value : internal;

  if (name !== undefined) {
    // The radios are the state: the chosen pill is drawn from `:checked` in
    // the stylesheet, so a form that sets its radios (a reset, a discard)
    // moves the pill with them.
    return (
      <fieldset
        className={['anser-segmented-field', className].filter(Boolean).join(' ')}
      >
        {label != null && <legend className="anser-segmented-field__label">{label}</legend>}
        <div className={['anser-segmented', `anser-segmented--${size}`].join(' ')}>
          {options.map((option) => (
            <label key={option.value} className="anser-segmented__pill anser-segmented__pill--radio">
              <input
                type="radio"
                className="anser-segmented__input"
                name={name}
                value={option.value}
                {...(value !== undefined
                  ? { checked: option.value === value }
                  : { defaultChecked: option.value === defaultValue })}
                onChange={() => onChange?.(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
        {hint != null && <span className="anser-segmented-field__hint">{hint}</span>}
      </fieldset>
    );
  }

  return (
    <div
      role="group"
      className={['anser-segmented', `anser-segmented--${size}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {options.map((option) => {
        const on = option.value === selected;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={on}
            className={['anser-segmented__pill', on ? 'anser-segmented__pill--on' : undefined]
              .filter(Boolean)
              .join(' ')}
            onClick={() => {
              if (value === undefined) setInternal(option.value);
              onChange?.(option.value);
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
