import type { HTMLAttributes, ReactNode } from 'react';

export interface FactProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What the fact is: 13px at 600 in the secondary colour, a "Service area" or a "Callout fee". */
  label: ReactNode;
  /**
   * On the label's line, at its end: how the fact stands. Words ("Fixed",
   * "Checked") are drawn as the Knowledge board draws them, 13px at 600 in the
   * secondary colour; a node (a `Badge`, for "Needs you") is drawn as it is.
   * Left out, the label has the line to itself.
   */
  tag?: ReactNode;
  /** Where the fact came from, under the value: 13px in the secondary colour. */
  source?: ReactNode;
  /** The value, under the label: 14.5px in the ink, any node (words, chips, a number). */
  children?: ReactNode;
}

/**
 * One fact of a `FactList` (BO-962), as the Knowledge board draws a business
 * detail: the label (13px/600, secondary) with its optional tag at the end of
 * its line (words at 13px/600 in the secondary colour, a node as it is,
 * BO-966), the value (14.5px, ink) under it and the optional source (13px,
 * secondary) under that, 4px apart. It is a `dt` and its `dd`s held in a
 * `div`, so a screen reader reads the label and the value as a pair; the
 * label, the value, the tag and the source are in that order in the markup,
 * and the tag is placed on the label's line by the layout. Every colour is a
 * token; every other attribute goes on the fact.
 */
export function Fact({ label, tag, source, children, className, ...rest }: FactProps) {
  const word = typeof tag === 'string' || typeof tag === 'number';
  return (
    <div className={['anser-fact', className].filter(Boolean).join(' ')} {...rest}>
      <dt className="anser-fact__label">{label}</dt>
      <dd className="anser-fact__value">{children}</dd>
      {tag != null && <dd className={word ? 'anser-fact__tag anser-fact__tag--word' : 'anser-fact__tag'}>{tag}</dd>}
      {source != null && <dd className="anser-fact__source">{source}</dd>}
    </div>
  );
}

export interface FactListProps extends HTMLAttributes<HTMLDListElement> {
  /** The facts, each a `Fact`. */
  children?: ReactNode;
}

/**
 * A fact list (BO-962), the Knowledge board's business details: a `dl` of
 * `Fact`s, 14px apart, each 12px clear of a 1px line under it and no line
 * under the last. Extra attributes (`aria-label`, `data-…`) go on the list.
 */
export function FactList({ className, children, ...rest }: FactListProps) {
  return (
    <dl className={['anser-fact-list', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </dl>
  );
}
