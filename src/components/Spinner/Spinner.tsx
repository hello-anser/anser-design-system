import type { HTMLAttributes } from 'react';

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** `sm` is 16px, beside a line of words; `md` (the default) is 20px, at the head of a panel. */
  size?: 'sm' | 'md';
  /**
   * What a screen reader hears, e.g. "Waiting for your test call". Without
   * it the spinner is decorative and hidden, and the words beside it speak.
   */
  label?: string;
}

/**
 * Something is on its way that the screen will show by itself, as the Getting
 * live board draws its wait for the first test call: a hairline ring with a
 * Blue Deep arc turning once a second, still for anyone who asks for reduced
 * motion. It never stands in for words: a wait is always said as well.
 */
export function Spinner({ size = 'md', label, className, ...rest }: SpinnerProps) {
  return (
    <span
      className={['anser-spinner', `anser-spinner--${size}`, className].filter(Boolean).join(' ')}
      {...(label === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label })}
      {...rest}
    />
  );
}
