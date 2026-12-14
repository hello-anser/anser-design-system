import type { HTMLAttributes, ReactNode } from 'react';

import { Icon } from '../Icon/Icon';
import { Wordmark } from '../Wordmark/Wordmark';

/** One of the aside's points: a title over a line, beside a tick. */
export interface AuthFramePoint {
  /** The point's title: "Keep your own number". */
  title: string;
  /** The line under it. */
  line: string;
}

export interface AuthFrameProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The aside's big line: "Welcome back." */
  headline: string;
  /** The aside's line under it. */
  sub?: string;
  /**
   * Points under the headline, as the SignUp board lists them: each a title
   * over a line beside a tick in a 28px Anser Blue circle. The ticks are
   * hidden from a screen reader; the words speak.
   */
  points?: AuthFramePoint[];
  /** The aside's foot: who trades as Anser. */
  foot?: ReactNode;
  /**
   * Where the person is in a run of pages, as the SignUp board draws
   * `SignUpSteps`: drawn first in the panel, above the back link, the glyph
   * and the title, across the panel's whole width. Pass a `Steps`.
   */
  steps?: ReactNode;
  /** A link back, above the title ("Back", "Back to sign in"). */
  back?: ReactNode;
  /**
   * A glyph above the title, drawn in the boards' 64px tile on the Blue wash
   * in the link colour, as VerifyEmail's "Check your email" draws `mail`:
   * pass an `Icon` at the board's size (`<Icon name="mail" size={30} />`).
   * Decorative, so hidden from a screen reader; the title speaks.
   */
  glyph?: ReactNode;
  /** The page's own heading, the form's title. */
  title: string;
  /** The line under the title. */
  lead?: ReactNode;
  /** Under a rule at the end of the panel: the way out ("Lost your phone? …"). */
  footer?: ReactNode;
  /** The form, its callouts and its buttons. */
  children?: ReactNode;
}

/**
 * The signed-out pages' frame: an ink aside with the logo, a headline and a
 * line or a list of points under it, and the page's own panel beside it,
 * 420px wide and centred, with optional steps across its top and an optional
 * glyph in a tile above the title.
 * The aside always places the reversed logo, because it is ink in both
 * themes. Below 860px the aside is a band with the logo alone.
 */
export function AuthFrame({
  headline,
  sub,
  points,
  foot,
  steps,
  back,
  glyph,
  title,
  lead,
  footer,
  children,
  className,
  ...rest
}: AuthFrameProps) {
  return (
    <div className={['anser-auth', className].filter(Boolean).join(' ')} {...rest}>
      <aside className="anser-auth__aside">
        <Wordmark size={32} className="anser-auth__logo" />
        <div className="anser-auth__pitch">
          <p className="anser-auth__headline">{headline}</p>
          {sub != null && <p className="anser-auth__sub">{sub}</p>}
          {points != null && points.length > 0 && (
            <ul className="anser-auth__points">
              {points.map((point) => (
                <li key={point.title} className="anser-auth__point">
                  <span className="anser-auth__tick" aria-hidden="true">
                    <Icon name="check" size={14} strokeWidth={3} />
                  </span>
                  <span className="anser-auth__point-text">
                    <span className="anser-auth__point-title">{point.title}</span>
                    <span className="anser-auth__point-line">{point.line}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {foot != null ? <p className="anser-auth__foot">{foot}</p> : <span />}
      </aside>
      <main className="anser-auth__main">
        <div className="anser-auth__panel">
          {steps != null && <div className="anser-auth__steps">{steps}</div>}
          {back != null && <div className="anser-auth__back">{back}</div>}
          {glyph != null && (
            <span className="anser-auth__glyph" aria-hidden="true">
              {glyph}
            </span>
          )}
          <div className="anser-auth__heading">
            <h1 className="anser-auth__title">{title}</h1>
            {lead != null && <div className="anser-auth__lead">{lead}</div>}
          </div>
          {children}
          {footer != null && (
            <>
              <hr className="anser-auth__rule" />
              <div className="anser-auth__footer">{footer}</div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
