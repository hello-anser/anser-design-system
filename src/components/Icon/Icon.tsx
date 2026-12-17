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
  // The Sidebar board's nav glyphs, at 20px in the rail and 22px in the
  // phone's bar, all stroked at 1.75. Its bookings, knowledge and phone and
  // hours glyphs are `calendar`, `book` and `clock` (drawn there at 1.75).
  /** Sidebar: Home. */
  home: { d: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z', stroke: 1.75 },
  /** Sidebar: Calls, a handset. */
  phone: {
    d: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
    stroke: 1.75,
  },
  /** Sidebar: Callers, two people. */
  people: {
    d: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.5a4 4 0 0 1 0 7.5M19 14a5 5 0 0 1 3 5v2',
    stroke: 1.75,
  },
  /** Sidebar: Set-up, a speech bubble with no lines in it. */
  bubble: { d: 'M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z', stroke: 1.75 },
  /** Sidebar: Rules, a list with each line ticked. */
  checklist: { d: 'M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2', stroke: 1.75 },
  /** Sidebar: Call settings, two sliders. */
  sliders: { d: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4', stroke: 1.75 },
  /** Sidebar: Billing, a card. */
  card: { d: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4', stroke: 1.75 },
  /** Sidebar: Settings, a gear. */
  gear: {
    d: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
    stroke: 1.75,
  },
  /** Rules: the chevron at the end of a row that opens a drawer, at 20px. */
  'chevron-right': { d: 'M9 6l6 6-6 6', stroke: 1.75 },
  /** DivertHelpers: "No call has reached Anser yet", at 22px in its 40px mark. */
  alert: { d: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 8v5M12 16v.5', stroke: 1.9 },
  /** DivertHelpers: "Copy the code", at 20px in the button. */
  copy: {
    d: 'M9 9h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
    stroke: 1.9,
  },
  // The GettingLive board's divert code and Hear it first actions, at 18px
  // beside the button's words, stroked at 1.9. Its Copy glyph is `copy`.
  /** GettingLive: "Scan it", a square code a phone's camera reads. */
  qr: { d: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2', stroke: 1.9 },
  /** GettingLive: Hear it first's "Test call", a headset. */
  headset: {
    d: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2-2h1v6H6a2 2 0 0 1-2-2zM20 14a2 2 0 0 0-2-2h-1v6h1a2 2 0 0 0 2-2zM17 18a4 4 0 0 1-4 3h-1',
    stroke: 1.9,
  },
  // The AdminSidebar board's staff rail glyphs, at 20px, stroked at 1.75.
  // Its Team glyph is `people` and the lock beside "Superadmin only" is
  // `lock` (drawn there at 14px and 1.9).
  /** AdminSidebar: Customers, a building. */
  building: { d: 'M4 20V6a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v14M14 10h5a1 1 0 0 1 1 1v9M3 20h18M8 9h2M8 13h2M8 17h2', stroke: 1.75 },
  /** AdminSidebar: Demos, a screen on a stand with a play mark. */
  screen: {
    d: 'M5 4h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM8 20h8M12 16v4M10.5 8v4l3.5-2z',
    stroke: 1.75,
  },
  /** AdminSidebar: Our lines, a pulse. */
  pulse: { d: 'M3 12h4l2-6 4 12 2-6h6', stroke: 1.75 },
  /** AdminSidebar: Switches, a toggle. */
  toggle: { d: 'M8 7h8a4 4 0 0 1 0 8H8a4 4 0 0 1 0-8zM16 11h.01M5 19h14', stroke: 1.75 },
  /** AdminCustomerNew, AdminCustomer, AdminDemo: the back arrow before "Customers" or "Demos", at 18px. */
  'chevron-left': { d: 'M15 6l-6 6 6 6', stroke: 2 },
  /** Receptionist: "Browse voices", a waveform. */
  voices: { d: 'M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4', stroke: 1.75 },
  /** Calls and the Voice library: a search field's magnifier (BO-981). */
  search: { d: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4', stroke: 1.75 },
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
