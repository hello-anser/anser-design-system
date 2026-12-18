import type { InputHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Micro-label above the field, set in the mono instrument idiom. */
  label?: string;
  /** Helper text below the field — 11px, muted. */
  hint?: string;
  /**
   * Validation message. Replaces the hint, turns the field border red and
   * sets `aria-invalid` on the input.
   */
  error?: string;
  /** JetBrains Mono field text — for URLs, phone numbers, references. */
  mono?: boolean;
  /**
   * Something at the right of the label's line, such as a "Forgot your
   * password?" link (BO-798). The label then needs `label` too.
   */
  labelEnd?: ReactNode;
  /**
   * Something inside the field at its right end, such as a Show button
   * (BO-798). The field's text stops short of it.
   */
  end?: ReactNode;
  /**
   * Something inside the field at its left, such as the search boards'
   * magnifier (BO-981, `<Icon name="search" />`), in the secondary colour,
   * 8px before the text, which starts after it. Beside or without `end`.
   */
  start?: ReactNode;
}

/**
 * Single-line text field. Quiet panel surface at rest; focus is its one amber
 * moment — amber border plus a soft ring — so colour lands only where typing happens.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, mono = false, labelEnd, end, start, className, ...rest },
  ref
) {
  return (
    <label
      className={[
        'anser-input',
        mono && 'anser-input--mono',
        error != null && 'anser-input--error',
        end != null && 'anser-input--with-end',
        start != null && 'anser-input--with-start',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {label != null &&
        (labelEnd != null ? (
          <span className="anser-input__label-row">
            <span className="anser-label anser-input__label">{label}</span>
            {labelEnd}
          </span>
        ) : (
          <span className="anser-label anser-input__label">{label}</span>
        ))}
      {end != null || start != null ? (
        <span className="anser-input__control">
          {start != null && <span className="anser-input__start">{start}</span>}
          <input
            ref={ref}
            className="anser-input__field"
            aria-invalid={error != null ? true : undefined}
            {...rest}
          />
          {end != null && <span className="anser-input__end">{end}</span>}
        </span>
      ) : (
        <input
          ref={ref}
          className="anser-input__field"
          aria-invalid={error != null ? true : undefined}
          {...rest}
        />
      )}
      {error != null ? (
        <span className="anser-input__error">{error}</span>
      ) : hint != null ? (
        <span className="anser-input__hint">{hint}</span>
      ) : null}
    </label>
  );
});
