import type { HTMLAttributes, ReactNode } from 'react';
import { Children } from 'react';

export interface StateCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /**
   * `empty`: nothing has happened yet ("No calls yet"), a grey card with
   * the icon in a tile. `failed`: something went wrong that the owner must
   * act on ("We could not reach you"), outlined in the danger colour.
   */
  variant: 'empty' | 'failed';
  /**
   * `empty`: the glyph in the 48px tile, a 24px inline SVG on
   * `currentColor`. `failed`: drawn before `status` in place of its dot.
   */
  icon?: ReactNode;
  /** `failed` only: the short line above the title, e.g. "Handover failed". */
  status?: ReactNode;
  /** The heading, 21px/600, e.g. "No calls yet". */
  title: ReactNode;
  /** The one sentence: what happened and what to do about it. */
  children?: ReactNode;
  /**
   * Up to two actions, e.g. a `Button` and a link. More than two throws:
   * a state card asks for one thing, two at most.
   */
  actions?: ReactNode;
}

/**
 * A screen's empty or failed state, as the canvas's States board draws it:
 * an icon, a title, one sentence and up to two actions. Empty is the grey
 * card lifted by the one shadow; failed is outlined in the danger colour and
 * says what failed in words, never by colour alone.
 */
export function StateCard({
  variant,
  icon,
  status,
  title,
  children,
  actions,
  className,
  ...rest
}: StateCardProps) {
  if (Children.toArray(actions).length > 2) {
    throw new Error('StateCard: a state card takes at most two actions.');
  }
  const failed = variant === 'failed';

  return (
    <section
      className={['anser-state-card', `anser-state-card--${variant}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {!failed && icon != null && (
        <span className="anser-state-card__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {failed && (status != null || icon != null) && (
        <span className="anser-state-card__status">
          <span className={icon != null ? 'anser-state-card__glyph' : 'anser-state-card__dot'} aria-hidden="true">
            {icon}
          </span>
          {status}
        </span>
      )}
      <h2 className="anser-state-card__title">{title}</h2>
      {children != null && <p className="anser-state-card__text">{children}</p>}
      {actions != null && <div className="anser-state-card__actions">{actions}</div>}
    </section>
  );
}
