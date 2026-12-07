import type { HTMLAttributes, ReactNode } from 'react';

import { Wordmark } from '../Wordmark/Wordmark';

export interface AuthFrameProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The aside's big line: "Welcome back." */
  headline: string;
  /** The aside's line under it. */
  sub?: string;
  /** The aside's foot: who trades as Anser. */
  foot?: ReactNode;
  /** A link back, above the title ("Back", "Back to sign in"). */
  back?: ReactNode;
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
 * line under it, and the page's own panel beside it, 420px wide and centred.
 * The aside always places the reversed logo, because it is ink in both
 * themes. Below 860px the aside is a band with the logo alone.
 */
export function AuthFrame({
  headline,
  sub,
  foot,
  back,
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
        </div>
        {foot != null ? <p className="anser-auth__foot">{foot}</p> : <span />}
      </aside>
      <main className="anser-auth__main">
        <div className="anser-auth__panel">
          {back != null && <div className="anser-auth__back">{back}</div>}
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
