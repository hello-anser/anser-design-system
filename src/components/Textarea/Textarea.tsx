import type { TextareaHTMLAttributes } from 'react';
import { forwardRef } from 'react';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Label above the box, as `Input`'s. */
  label?: string;
  /** Helper text below the box, as `Input`'s. */
  hint?: string;
  /**
   * Validation message. Replaces the hint, turns the box's border red and
   * sets `aria-invalid` on the textarea, as `Input`'s.
   */
  error?: string;
  /** Lines of text the box shows before it scrolls. Defaults to 4. */
  rows?: number;
}

/**
 * Text box of more than one line: a note, a custom rule, a list of email
 * addresses. One of the `Input` family: the same field, label, hint and
 * error, so a change to the input's look reaches it; it renders statically
 * and posts with a plain form.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, rows = 4, className, ...rest },
  ref
) {
  return (
    <label
      className={['anser-input', 'anser-textarea', error != null && 'anser-input--error', className]
        .filter(Boolean)
        .join(' ')}
    >
      {label != null && <span className="anser-label anser-input__label">{label}</span>}
      <textarea
        ref={ref}
        className="anser-input__field anser-textarea__field"
        rows={rows}
        aria-invalid={error != null ? true : undefined}
        {...rest}
      />
      {error != null ? (
        <span className="anser-input__error">{error}</span>
      ) : hint != null ? (
        <span className="anser-input__hint">{hint}</span>
      ) : null}
    </label>
  );
});
