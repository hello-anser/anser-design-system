import type { HTMLAttributes, ReactNode } from 'react';
import { Children, isValidElement } from 'react';

export interface SettingRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** What the row is about: 15px at 600, "Two-step sign-in", say. */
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
   * "Call summaries"): 13px in the secondary colour, right-aligned, at most
   * half the row, and it wraps before the words do.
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
   * its own.
   */
  tone?: 'line' | 'inset' | 'plain';
}

/**
 * A setting's row (BO-954), as the Settings and Call settings boards draw
 * them: a title over an optional note on the left, an optional read-only
 * state and an optional control on the right, a 1px line under it, or the
 * board's inset and plain rows by `tone`. Every colour is a token; every
 * other attribute (an `id`, `data-…`) goes on the row.
 */
export function SettingRow({
  title,
  note,
  lead,
  state,
  children,
  tone = 'line',
  className,
  ...rest
}: SettingRowProps) {
  return (
    <div
      className={[
        'anser-setting-row',
        tone === 'line' ? undefined : `anser-setting-row--${tone}`,
        lead != null ? 'anser-setting-row--lead' : undefined,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {lead != null && <span className="anser-setting-row__lead">{lead}</span>}
      <span className="anser-setting-row__words">
        <span className="anser-setting-row__title">{title}</span>
        {note != null && <span className="anser-setting-row__note">{note}</span>}
      </span>
      {state != null && <span className="anser-setting-row__state">{state}</span>}
      {children != null && <div className="anser-setting-row__end">{children}</div>}
    </div>
  );
}

export interface SettingListProps extends HTMLAttributes<HTMLUListElement> {
  /**
   * As its rows'. `line` rows sit flush, their own lines between them.
   * `inset` is Record calls' well: the raised surface, a 12px radius, a 1px
   * line between rows. `plain` rows sit 16px apart.
   */
  tone?: 'line' | 'inset' | 'plain';
  /** The rows, each a `SettingRow`. Each is held in its own list item. */
  children?: ReactNode;
}

/**
 * A list of `SettingRow`s (BO-954): one row an item, flush, in the inset
 * well, or 16px apart. Extra attributes (`aria-label`, `data-…`) go on the
 * list.
 */
export function SettingList({ tone = 'line', className, children, ...rest }: SettingListProps) {
  return (
    <ul
      className={['anser-setting-list', tone === 'line' ? undefined : `anser-setting-list--${tone}`, className]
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
