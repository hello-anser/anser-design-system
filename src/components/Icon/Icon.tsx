import type { SVGAttributes } from 'react';

/**
 * The glyphs, each path taken byte for byte from the board that draws it
 * (Ali's canvas "Anser dashboard design"), on a 24px grid, stroked, never
 * filled. `stroke` is each board's own weight for the glyph at its usual
 * size; `strokeWidth` overrides it where a board draws one heavier (the
 * 14px tick in a filled circle is 3).
 */
const ICONS = {
  /** VerifyEmail's "Check your email" tile; ConfirmEmail's address tile; Receptionist's "Emails you every call". */
  mail: { d: 'M3 6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 6l9 7 9-7', stroke: 1.75 },
  /** VerifyEmail: "The link works once, for 24 hours." */
  clock: { d: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', stroke: 1.9 },
  /** VerifyEmail: "Nothing after two minutes? Look in junk, or send it again." */
  message: { d: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM7 10h10M7 14h6', stroke: 1.9 },
  /** SignUpPlan's included lines, SignUpPay's points, SignUpWelcome's tick. */
  check: { d: 'M5 12.5l4.5 4.5L19 7.5', stroke: 2.4 },
  /** SignUpPay: the money-back guarantee. */
  'shield-check': { d: 'M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.500-7-5.500-7-10V6zM9 12l2 2 4-4', stroke: 1.9 },
  /** SignUpPay: "You type your card details here, on Stripe's own form." */
  lock: { d: 'M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z', stroke: 1.75 },
  /** SignUpPay's "Continue to payment", SignUpWelcome's "Go to your dashboard". */
  'arrow-right': { d: 'M5 12h14M13 6l6 6-6 6', stroke: 2.2 },
  // The Receptionist board's "What it can do" tiles, each at 22px in a 40px
  // tile. Its "Emails you every call" tile draws `mail`'s path, so it is `mail`.
  /** Receptionist: "Answers questions", from the business's knowledge. */
  book: { d: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11', stroke: 1.75 },
  /** Receptionist: "Books jobs", into the business's calendar. */
  calendar: { d: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8 2v4M16 2v4', stroke: 1.75 },
  /** Receptionist: "Hands over to you", a phone with an arrow out of it. */
  'phone-forward': {
    d: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2zM15 3h6v6M21 3l-6 6',
    stroke: 1.75,
  },
  /** Receptionist: "Texts the caller", a speech bubble with its tail. */
  chat: { d: 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM8 10h8M8 13h5', stroke: 1.75 },
  /** Receptionist: "Knows returning callers". */
  person: { d: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1', stroke: 1.75 },
} as const;

export type IconName = keyof typeof ICONS;

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'children' | 'fill' | 'stroke'> {
  /** Which glyph. */
  name: IconName;
  /** Width and height in px. Default 18, the boards' size beside a line of words. */
  size?: number;
  /**
   * The glyph's colour, from the semantic tokens. `current` (the default)
   * takes the text colour around it; `muted` is secondary text; `positive`
   * is the booked green the boards tick a line with; `info` is Blue Deep,
   * the link colour, as SignUpPay ticks Stripe's points.
   */
  tone?: 'current' | 'muted' | 'positive' | 'info';
  /** Overrides the glyph's own stroke weight. */
  strokeWidth?: number;
  /**
   * What a screen reader hears. Without it the glyph is decorative and
   * hidden, and the words beside it speak.
   */
  label?: string;
}

/**
 * One glyph from the boards, an inline SVG stroked in `currentColor`, so its
 * colour is always a token and it follows the theme. Decorative unless it is
 * given a `label`: a glyph never stands in for the words beside it.
 */
export function Icon({ name, size = 18, tone = 'current', strokeWidth, label, className, ...rest }: IconProps) {
  const glyph = ICONS[name];
  return (
    <svg
      className={['anser-icon', tone === 'current' ? undefined : `anser-icon--${tone}`, className]
        .filter(Boolean)
        .join(' ')}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth ?? glyph.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      data-icon={name}
      {...(label === undefined ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label })}
      {...rest}
    >
      <path d={glyph.d} />
    </svg>
  );
}
