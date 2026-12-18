import type { HTMLAttributes, ReactNode } from 'react';

/** The tones the canvas's Parts board draws. */
export type BadgeTone = 'booked' | 'answered' | 'missed' | 'quiet' | 'needs-you';

/**
 * The tones before BO-784, kept as aliases until no call site uses them.
 * Each renders as the board tone it maps to.
 */
export type BadgeLegacyTone = 'neutral' | 'amber' | 'green' | 'red' | 'steel' | 'navy';

const LEGACY: Record<BadgeLegacyTone, BadgeTone> = {
  neutral: 'quiet',
  steel: 'quiet',
  green: 'booked',
  red: 'missed',
  amber: 'answered',
  navy: 'needs-you',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * What the label says about the call or the state.
   * `booked`: green. `answered`: blue wash. `missed`: red. `quiet`: grey,
   * for handed over, message taken or coming soon. `needs-you`: solid
   * blue, for the one thing the owner has to do. Defaults to `quiet`.
   * The old tone names still work and render as the tone they map to.
   */
  tone?: BadgeTone | BadgeLegacyTone;
  /** A leading 7px dot in the label's own colour, for lists of calls. */
  dot?: boolean;
  /**
   * `md` (the default): the Parts board's 28px pill, `0 12px`. `sm`: the
   * Knowledge board's compact pill, `2px 10px` with no fixed height, for a
   * label that sits on a line of text (a fact's "Needs you") and must be no
   * taller than it. Same type, radius and tones at either size.
   */
  size?: 'md' | 'sm';
  /** The label, e.g. "Booked" or "Handed over". */
  children?: ReactNode;
}

/** The board tone a tone name renders as. */
function badgeTone(tone: BadgeTone | BadgeLegacyTone): BadgeTone {
  return (LEGACY as Record<string, BadgeTone>)[tone] ?? (tone as BadgeTone);
}

/**
 * A label that only tells you something. It never has an outline, so it
 * is never mistaken for a button.
 */
export function Badge({ tone = 'quiet', dot = false, size = 'md', className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={['anser-badge', `anser-badge--${badgeTone(tone)}`, size === 'sm' && 'anser-badge--sm', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {dot && <span className="anser-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
