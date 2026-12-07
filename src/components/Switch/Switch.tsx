import type { ButtonHTMLAttributes } from 'react';
import { forwardRef, useState } from 'react';

export interface SwitchProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  /** Controlled on/off state. When set, the switch follows this prop and `defaultChecked` is ignored. */
  checked?: boolean;
  /** Initial state for uncontrolled use. Off by default. */
  defaultChecked?: boolean;
  /** Called with the next state when the user toggles. Optional — the switch renders fine without it. */
  onChange?: (checked: boolean) => void;
  /** Text label rendered 15px to the right of the track. Clicking it toggles the switch. */
  label?: string;
  /** Greys the whole control out, label included, and blocks toggling. */
  disabled?: boolean;
  /**
   * Something the owner cannot change. Renders a lock and the words
   * (`lockedLabel`) in place of the switch, never a greyed switch.
   */
  locked?: boolean;
  /** The words beside the lock. "Always on" by default. */
  lockedLabel?: string;
  /** id on the underlying element, for external labels or tests. */
  id?: string;
  /** Extra class on the root element. */
  className?: string;
}

/**
 * On/off toggle — a real `<button role="switch">`, never a styled checkbox.
 * On is Anser Blue with an ink knob; off is a Steel outline. One switch
 * everywhere, and a setting that cannot change shows a lock and the words.
 */
export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    checked,
    defaultChecked = false,
    onChange,
    label,
    disabled,
    locked = false,
    lockedLabel = 'Always on',
    id,
    className,
    onClick,
    ...rest
  },
  ref
) {
  const [internal, setInternal] = useState(defaultChecked);
  const on = checked !== undefined ? checked : internal;

  if (locked) {
    const name = rest['aria-label'];
    return (
      <span
        id={id}
        className={['anser-switch', 'anser-switch--locked', className].filter(Boolean).join(' ')}
        {...(name ? { role: 'group', 'aria-label': name } : {})}
      >
        <span className="anser-switch__lock">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z" />
          </svg>
          {lockedLabel}
        </span>
        {label != null && <span className="anser-switch__label">{label}</span>}
      </span>
    );
  }

  return (
    <button
      ref={ref}
      id={id}
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      className={['anser-switch', on ? 'anser-switch--on' : undefined, className]
        .filter(Boolean)
        .join(' ')}
      onClick={(event) => {
        onClick?.(event);
        if (checked === undefined) setInternal(!on);
        onChange?.(!on);
      }}
      {...rest}
    >
      <span className="anser-switch__track" aria-hidden="true">
        <span className="anser-switch__knob" />
      </span>
      {label != null && <span className="anser-switch__label">{label}</span>}
    </button>
  );
});
