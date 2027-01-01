import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { Children, isValidElement } from 'react';

import { Icon } from '../Icon/Icon';

export interface SettingRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onClick'> {
  /** What the row is about: 14.5px at 600, "Two-step sign-in", say. */
  title: ReactNode;
  /** A line under the title: 13px in the secondary colour. It wraps. */
  note?: ReactNode;
  /**
   * A mark before the words, the Call settings board's Always on tick: a
   * 32px tile on the surface colour, its mark in the booked green.
   */
  lead?: ReactNode;
  /**
   * What the row reads on its right, with nothing to press ("Owner",
   * "Call summaries"): 13px in the secondary colour, right-aligned, as wide
   * as its words up to half the row, where it wraps; a long note beside it
   * wraps rather than squeezing it.
   */
  state?: ReactNode;
  /**
   * What you press on the right: a `Switch`, a `Button`, a link. It never
   * shrinks, so on a phone the words wrap and the control stays put.
   */
  children?: ReactNode;
  /**
   * `line` (the default) is the Settings board's row: at least 52px tall
   * (a title over a note fits it), the words and the end part centred across
   * it, a 1px line under it.
   * `inset` is the Call settings board's row inside Record calls' well:
   * padding 14px 16px, top-aligned, 24px apart, no line of its own (its
   * `SettingList` draws one between rows). `plain` is the Always on and On
   * the way cards' row: the words (and a lead) with no line and no height of
   * its own. `flush` is the Rules board's row (BO-960), edge to edge in a
   * card with no padding: at least 72px tall, padding 8px 24px, a 1px line
   * above it.
   */
  tone?: 'line' | 'inset' | 'plain' | 'flush';
  /**
   * Makes the whole row one `<button type="button">` (BO-960), the Rules
   * board's row that opens a drawer: pressing anywhere on it calls this, its
   * `aria-*` (an `aria-haspopup="dialog"`, say) are passed through, and it
   * ends in the state and a chevron, 10px apart. A button row holds no
   * control of its own, so its `children` are not drawn.
   */
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
}

/**
 * A setting's row (BO-954), as the Settings and Call settings boards draw
 * them: a title over an optional note on the left, an optional read-only
 * state and an optional control on the right, a 1px line under it, or the
 * board's inset, plain and flush rows by `tone`. With an `onClick` the whole
 * row is one button ending in a chevron, the Rules board's row that opens a
 * drawer (BO-960). Every colour is a token; every other attribute (an `id`,
 * `data-…`, `aria-…`) goes on the row.
 */
export function SettingRow({
  title,
  note,
  lead,
  state,
  children,
  tone = 'line',
  onClick,
  className,
  ...rest
}: SettingRowProps) {
  const button = onClick !== undefined;
  const classes = [
    'anser-setting-row',
    tone === 'line' ? undefined : `anser-setting-row--${tone}`,
    lead != null ? 'anser-setting-row--lead' : undefined,
    button ? 'anser-setting-row--button' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const words = (
    <>
      {lead != null && <span className="anser-setting-row__lead">{lead}</span>}
      <span className="anser-setting-row__words">
        <span className="anser-setting-row__title">{title}</span>
        {note != null && <span className="anser-setting-row__note">{note}</span>}
      </span>
    </>
  );
  if (button) {
    return (
      <button
        type="button"
        className={classes}
        onClick={onClick}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {words}
        <span className="anser-setting-row__opens">
          {state != null && <span className="anser-setting-row__state">{state}</span>}
          <Icon name="chevron-right" size={20} />
        </span>
      </button>
    );
  }
  return (
    <div className={classes} {...rest}>
      {words}
      {state != null && <span className="anser-setting-row__state">{state}</span>}
      {children != null && <div className="anser-setting-row__end">{children}</div>}
    </div>
  );
}

export interface SettingListProps extends HTMLAttributes<HTMLUListElement> {
  /**
   * As its rows'. `line` rows sit flush, their own lines between them.
   * `inset` is Record calls' well: the raised surface, a 9px radius, a 1px
   * line between rows. `plain` rows sit 16px apart.
   */
  tone?: 'line' | 'inset' | 'plain';
  /**
   * How far apart a `plain` list's rows sit (BO-993). Omitted, 16px: the
   * Call settings board's Always on card and the Rules board's. `tight` is
   * 14px, the Call settings board's On the way card. Only `tight` adds a
   * class, and it spaces only a `plain` list.
   */
  spacing?: 'tight';
  /** The rows, each a `SettingRow`. Each is held in its own list item. */
  children?: ReactNode;
}

/**
 * A list of `SettingRow`s (BO-954): one row an item, flush, in the inset
 * well, or 16px apart (14px with `spacing="tight"`, BO-993). Extra
 * attributes (`aria-label`, `data-…`) go on the list.
 */
export function SettingList({ tone = 'line', spacing, className, children, ...rest }: SettingListProps) {
  return (
    <ul
      className={[
        'anser-setting-list',
        tone === 'line' ? undefined : `anser-setting-list--${tone}`,
        spacing === 'tight' ? 'anser-setting-list--tight' : undefined,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {Children.toArray(children).map((child, at) => (
        <li key={isValidElement(child) && child.key != null ? child.key : at} className="anser-setting-list__item">
          {child}
        </li>
      ))}
    </ul>
  );
}
