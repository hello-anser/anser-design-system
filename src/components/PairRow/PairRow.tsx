import type { FormHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { Children, isValidElement } from 'react';

/** What a pair row is drawn from, whichever element it is. */
export interface PairRowParts {
  /** What the row is: 14.5px at 600 on the left, a weekday or a job type, say. */
  label: ReactNode;
  /**
   * Its value on the right: 14.5px, right-aligned, in the secondary colour by
   * default. It takes the room the label leaves, so it wraps before the
   * label does.
   */
  value?: ReactNode;
  /** The value in tabular figures: hours, a length, a date. */
  tabular?: boolean;
  /**
   * The value's colour, named by its token: `secondary` (the default) or
   * `text`, the PhoneHours board's open day, whose hours are in the ink.
   */
  valueTone?: 'secondary' | 'text';
  /** What you press, after the value: a `Button`, or a form holding one. It never shrinks. */
  end?: ReactNode;
  /**
   * A line of its own under the row, across its width: a `Badge` that would
   * otherwise hold the label to its own width.
   */
  note?: ReactNode;
  /** `40` (the default) is the PhoneHours board's row; `44` the Bookings board's job type. */
  size?: 40 | 44;
  /**
   * Drawn first inside the row and laid out nowhere: a form row's hidden
   * fields, or the hidden fields a row carries for the form round it.
   */
  children?: ReactNode;
}

/** A pair row drawn as a `div`: inside a form, or in no form at all. */
export interface PairRowDivProps extends PairRowParts, Omit<HTMLAttributes<HTMLDivElement>, keyof PairRowParts> {
  as?: 'div';
}

/** A pair row that is itself a `form`: its `method`, `action` and fields are the form's. */
export interface PairRowFormProps extends PairRowParts, Omit<FormHTMLAttributes<HTMLFormElement>, keyof PairRowParts> {
  as: 'form';
}

export type PairRowProps = PairRowDivProps | PairRowFormProps;

/**
 * A pair row (BO-961), as the PhoneHours and Bookings boards draw the week,
 * the closures and the job types: what it is on the left at 14.5px/600, its
 * value on the right in the secondary colour (tabular on request), an
 * optional end part after it, at least 40px or 44px tall. Hold rows in a
 * `PairList`, which draws a 1px line between them and none under the last.
 * `as="form"` makes the row its own form, so a remove row keeps its fields;
 * on a phone a row with an end part puts the label and the end on one line
 * and the value under them. Every colour is a token; every other attribute
 * goes on the row.
 */
export function PairRow(props: PairRowProps) {
  const { label, value, tabular, valueTone = 'secondary', end, note, size = 40, children, className, ...rest } = props;
  const classes = [
    'anser-pair-row',
    size === 44 ? 'anser-pair-row--44' : undefined,
    end != null ? 'anser-pair-row--end' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const valueClasses = [
    'anser-pair-row__value',
    valueTone === 'text' ? 'anser-pair-row__value--text' : undefined,
    tabular ? 'anser-pair-row__value--tabular' : undefined,
  ]
    .filter(Boolean)
    .join(' ');
  const parts = (
    <>
      {children}
      <span className="anser-pair-row__label">{label}</span>
      {value != null && <span className={valueClasses}>{value}</span>}
      {end != null && <div className="anser-pair-row__end">{end}</div>}
      {note != null && <div className="anser-pair-row__note">{note}</div>}
    </>
  );
  if (rest.as === 'form') {
    const { as: _form, ...form } = rest;
    return (
      <form className={classes} {...form}>
        {parts}
      </form>
    );
  }
  const { as: _div, ...div } = rest;
  return (
    <div className={classes} {...div}>
      {parts}
    </div>
  );
}

export interface PairListProps extends HTMLAttributes<HTMLUListElement> {
  /** The rows, each a `PairRow`. Each is held in its own list item. */
  children?: ReactNode;
}

/**
 * A list of `PairRow`s (BO-961): one row an item, a 1px line between rows
 * and none under the last. Extra attributes (`aria-label`, `data-…`) go on
 * the list.
 */
export function PairList({ className, children, ...rest }: PairListProps) {
  return (
    <ul className={['anser-pair-list', className].filter(Boolean).join(' ')} {...rest}>
      {Children.toArray(children).map((child, at) => (
        <li key={isValidElement(child) && child.key != null ? child.key : at} className="anser-pair-list__item">
          {child}
        </li>
      ))}
    </ul>
  );
}
