import type { HTMLAttributes, ReactNode } from 'react';

export interface CodePanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What the code is for, e.g. "Dial this once from your mobile". */
  label: ReactNode;
  /** The code to dial, e.g. "**61*01214960123**10#". Omit, or pass null, for a setting with no one code. */
  code?: ReactNode;
  /** The sentence under the code, e.g. "Your phone rings for 10 seconds first, then Anser answers." */
  children?: ReactNode;
  /** The row of actions under the sentence, e.g. Copy and Scan it, 8px apart and wrapping. */
  actions?: ReactNode;
  /**
   * `md` is the Getting live board's panel (16px padding, a 12px radius, the
   * code at 24px); `lg` is the DivertHelpers board's phone page (20px padding,
   * a 20px radius, the code at 21px).
   */
  size?: 'md' | 'lg';
}

/**
 * The code a business dials to divert its phone, on the blue wash: a label,
 * the code in tabular figures, a sentence and a row of actions, as the Getting
 * live board draws it and, at `lg`, the DivertHelpers board's phone page. The
 * code wraps rather than overflowing a phone's width. Every colour is a token.
 */
export function CodePanel({ label, code, children, actions, size = 'md', className, ...rest }: CodePanelProps) {
  return (
    <div className={['anser-code-panel', `anser-code-panel--${size}`, className].filter(Boolean).join(' ')} {...rest}>
      <span className="anser-code-panel__label">{label}</span>
      {code === undefined || code === null ? null : <span className="anser-code-panel__code">{code}</span>}
      {children === undefined || children === null ? null : <span className="anser-code-panel__sentence">{children}</span>}
      {actions === undefined || actions === null ? null : <div className="anser-code-panel__actions">{actions}</div>}
    </div>
  );
}
