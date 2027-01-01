import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode, Ref } from 'react';
import { Children, forwardRef, isValidElement } from 'react';

export interface LinkRowProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title' | 'href'> {
  /**
   * Where the row goes. The whole row is the one link. Without it the row is
   * the same row drawn as a `div`, and is no link: the Bookings board's jobs,
   * which have no page of their own (BO-939).
   */
  href?: string;
  /** The row's title: 14.5px at 600, the caller's name, say. */
  title: ReactNode;
  /** A line under the title: 13px in the secondary colour. In the plain tone it is one line, cut with an ellipsis. */
  note?: ReactNode;
  /**
   * A part before the title (BO-939), the Bookings board's job row: 72px wide,
   * 16px at 600 in tabular figures, a booking's time, say. With it the row
   * takes that board's measures (64px tall, padding 10px 16px) and its end
   * part is 13px in the secondary colour; on a phone the start is 56px wide
   * and the end part sits under the note. Inline rows only.
   */
  start?: ReactNode;
  /** A part after the title, a `Badge`, say. */
  end?: ReactNode;
  /** The row's far end: 13px in the secondary colour, tabular figures, 64px wide and right-aligned (a longer one wraps). A time, say. */
  meta?: ReactNode;
  /**
   * The word that says what pressing does ("Answer", "Set"), in the link
   * colour and underlined, at the row's end. It is words inside the row,
   * never a second link: the whole row is the link.
   */
  action?: ReactNode;
  /**
   * `plain` (the default) is the Main board's call row: no fill, 8px 12px.
   * `raised` is its Needs you row: the surface colour with a 1px inset line,
   * 12px 16px, for a row that asks something of the reader.
   */
  tone?: 'plain' | 'raised';
  /**
   * `inline` (the default) is the Main board's row: the title and note, then
   * the end, the meta and the action across it. `stacked` is the Calls
   * board's list row (BO-938): the title with the meta at that line's far
   * end, the note under them, the end part under the note, a 1px line under
   * the row, and the chosen state when `aria-current="true"`.
   */
  layout?: 'inline' | 'stacked';
}

/**
 * A row that is one link (BO-937), as the Main board draws Home's lists: a
 * title over an optional note, then an optional end part, meta and action
 * word, the whole row pressing through. `raised` is the board's Needs you
 * row; `layout="stacked"` the Calls board's list row, chosen when
 * `aria-current="true"` (BO-938); a `start` part the Bookings board's job
 * row, and with no `href` the row is a `div` that goes nowhere (BO-939).
 * Every colour is a token; every other anchor attribute passes through.
 */
export const LinkRow = forwardRef<HTMLElement, LinkRowProps>(function LinkRow(
  { href, title, note, start, end, meta, action, tone = 'plain', layout = 'inline', className, ...rest },
  ref
) {
  const startShown = layout !== 'stacked' && start != null;
  const classes = [
    'anser-link-row',
    tone === 'raised' ? 'anser-link-row--raised' : undefined,
    layout === 'stacked' ? 'anser-link-row--stacked' : undefined,
    startShown ? 'anser-link-row--start' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const root = (children: ReactNode) =>
    href === undefined ? (
      <div ref={ref as Ref<HTMLDivElement>} className={classes} {...(rest as HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    ) : (
      <a ref={ref as Ref<HTMLAnchorElement>} className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  if (layout === 'stacked') {
    return root(
      <>
        <span className="anser-link-row__top">
          <span className="anser-link-row__title">{title}</span>
          {meta != null && <span className="anser-link-row__meta">{meta}</span>}
        </span>
        {note != null && <span className="anser-link-row__note">{note}</span>}
        {end != null && <span className="anser-link-row__end">{end}</span>}
        {action != null && <span className="anser-link-row__action">{action}</span>}
      </>
    );
  }
  return root(
    <>
      {startShown && <span className="anser-link-row__start">{start}</span>}
      <span className="anser-link-row__body">
        <span className="anser-link-row__title">{title}</span>
        {note != null && <span className="anser-link-row__note">{note}</span>}
      </span>
      {end != null && <span className="anser-link-row__end">{end}</span>}
      {meta != null && <span className="anser-link-row__meta">{meta}</span>}
      {action != null && <span className="anser-link-row__action">{action}</span>}
    </>
  );
});

export interface LinkListProps extends HTMLAttributes<HTMLUListElement> {
  /** As its rows': `plain` rows sit 4px apart, `raised` rows 12px, as the Main board spaces them. */
  tone?: 'plain' | 'raised';
  /** Rows with a `start` part, the Bookings board's jobs, sit 8px apart (BO-939), whatever their tone. */
  start?: boolean;
  /** The rows, each a `LinkRow`. Each is held in its own list item. */
  children?: ReactNode;
}

/**
 * A list of `LinkRow`s (BO-937): a list, one row an item, 4px apart, or 12px
 * for raised rows. Extra attributes (`aria-label`, `data-…`) go on the list.
 */
export function LinkList({ tone = 'plain', start = false, className, children, ...rest }: LinkListProps) {
  return (
    <ul
      className={[
        'anser-link-list',
        tone === 'raised' ? 'anser-link-list--raised' : undefined,
        start ? 'anser-link-list--start' : undefined,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {Children.toArray(children).map((child, at) => (
        <li key={isValidElement(child) && child.key != null ? child.key : at} className="anser-link-list__item">
          {child}
        </li>
      ))}
    </ul>
  );
}
