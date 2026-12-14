import type { HTMLAttributes } from 'react';

export interface StatusDotProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children' | 'aria-hidden'> {
  /**
   * `booked` (the default) is the booked text colour, the Main board's live
   * green; `missed` is the missed text colour, for a line whose calls go to
   * the owner's own phone.
   */
  tone?: 'booked' | 'missed';
}

/**
 * A status dot, as the Main board draws Home's live chip: an 8px circle in
 * the booked text colour, or the missed text colour. Decorative, so always
 * hidden from a screen reader: the words beside it say what it shows. Every
 * colour is a token.
 */
export function StatusDot({ tone = 'booked', className, ...rest }: StatusDotProps) {
  return (
    <span
      className={['anser-status-dot', tone === 'missed' ? 'anser-status-dot--missed' : undefined, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
      aria-hidden="true"
    />
  );
}
