import type { ChangeEvent, ClipboardEvent, HTMLAttributes, KeyboardEvent } from 'react';

export interface CodeInputProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  /** The digits typed so far, left to right. Anything that is not a digit is dropped. */
  value?: string;
  /** How many boxes. */
  length?: number;
  /** The group's name for a screen reader. */
  label?: string;
  /** Draws every box in the danger colour, after a code that did not work. */
  invalid?: boolean;
  disabled?: boolean;
  /** Focus the first empty box on load. */
  autoFocus?: boolean;
  /** The digits after a key, a deletion or a paste. Without it the boxes are read-only. */
  onChange?: (value: string) => void;
}

const digitsOf = (text: string): string => text.replace(/\D/g, '');

/**
 * The digits after box `index` changed to `typed`, from `value`. One digit
 * typed into a box sets that box, two (a box that held one, typed over)
 * keep the new one, and more (a paste or the phone's autofill) fill from
 * the first box when they are the whole code, else from this one.
 */
function codeAfter(value: string, index: number, typed: string, length: number): string {
  const was = digitsOf(value).slice(0, length);
  let digits = digitsOf(typed);
  if (digits.length === 2 && was[index] !== undefined && digits.includes(was[index])) {
    digits = digits[0] === was[index] ? digits.slice(1) : digits.slice(0, 1);
  }
  if (digits.length >= length) return digits.slice(0, length);
  if (digits === '') return was.slice(0, index) + was.slice(index + 1);
  return (was.slice(0, index) + digits + was.slice(index + digits.length)).slice(0, length);
}

/** Box `index` of the group, to move the focus to. */
function box(group: Element | null, index: number): HTMLInputElement | null {
  return group?.querySelectorAll<HTMLInputElement>('input')[index] ?? null;
}

/**
 * A one-time code as a row of boxes, one digit each (six by default), read
 * as one group. The boxes carry no `name`: a form posts the code through a
 * field of its own, so what it sends does not depend on the boxes. A typed
 * digit moves on to the next box, Backspace on an empty box moves back, and a
 * paste of the whole code fills every box.
 */
export function CodeInput({
  value = '',
  length = 6,
  label = 'Six-digit code',
  invalid = false,
  disabled = false,
  autoFocus = false,
  onChange,
  className,
  ...rest
}: CodeInputProps) {
  const digits = digitsOf(value).slice(0, length);
  const firstEmpty = Math.min(digits.length, length - 1);

  const changed = (index: number) => (event: ChangeEvent<HTMLInputElement>) => {
    if (!onChange) return;
    const next = codeAfter(digits, index, event.currentTarget.value, length);
    onChange(next);
    const group = event.currentTarget.parentElement;
    if (next.length > digits.length) box(group, Math.min(next.length, length - 1))?.focus();
  };

  const keyed = (index: number) => (event: KeyboardEvent<HTMLInputElement>) => {
    const group = event.currentTarget.parentElement;
    if (event.key === 'Backspace' && event.currentTarget.value === '' && index > 0) {
      event.preventDefault();
      onChange?.(digits.slice(0, index - 1) + digits.slice(index));
      box(group, index - 1)?.focus();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      box(group, index - 1)?.focus();
    } else if (event.key === 'ArrowRight' && index < length - 1) {
      event.preventDefault();
      box(group, index + 1)?.focus();
    }
  };

  const pasted = (event: ClipboardEvent<HTMLDivElement>) => {
    const text = digitsOf(event.clipboardData.getData('text'));
    if (!onChange || text === '') return;
    event.preventDefault();
    const next = text.slice(0, length);
    onChange(next);
    box(event.currentTarget, Math.min(next.length, length - 1))?.focus();
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={['anser-code', invalid && 'anser-code--invalid', className].filter(Boolean).join(' ')}
      onPaste={pasted}
      {...rest}
    >
      {Array.from({ length }, (_, index) => (
        <input
          key={index}
          className="anser-code__box"
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${index + 1} of ${length}`}
          aria-invalid={invalid ? true : undefined}
          maxLength={length}
          value={digits[index] ?? ''}
          readOnly={onChange === undefined}
          disabled={disabled}
          autoFocus={autoFocus && index === firstEmpty}
          onChange={changed(index)}
          onKeyDown={keyed(index)}
        />
      ))}
    </div>
  );
}
