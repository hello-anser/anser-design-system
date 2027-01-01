import type { CSSProperties, HTMLAttributes, LiHTMLAttributes, ReactNode } from 'react';

/** One column of a `ColumnList`. */
export interface ColumnListColumn {
  /** The column's share of the row, as a grid track: `90px`, `1fr`, `auto`. Default `1fr`. */
  width?: string;
  /**
   * `secondary` is the secondary colour, an invoice's date, say; `strong` is
   * 600 weight, its amount. Unset, the text colour at 400.
   */
  tone?: 'secondary' | 'strong';
  /** Tabular figures, so amounts and dates line up down the column. */
  figures?: boolean;
}

/** One row of a `ColumnList`: its cells in column order. */
export interface ColumnListRow extends Omit<LiHTMLAttributes<HTMLLIElement>, 'children'> {
  /** React's key for the row, a record's id, say. It is not drawn. */
  key: string;
  /** The row's values, one per column, in the columns' order. A missing one is an empty cell. */
  cells: ReactNode[];
  /** Any `data-…` attribute goes on the row. */
  [attribute: `data-${string}`]: string | number | undefined;
}

export interface ColumnListProps extends Omit<HTMLAttributes<HTMLUListElement>, 'children'> {
  /** The columns, in order: each a width, a tone and figures. */
  columns: ColumnListColumn[];
  /** The rows, each a list item across every column. */
  rows: ColumnListRow[];
}

/** A track sized in `fr` takes the room the row leaves, and does so on a phone too. */
const fills = (width: string) => /\dfr\b/.test(width);

/**
 * Rows of plain values in columns (BO-964), as the Billing board draws its
 * invoices: no head row and no link across the row, each row at least 48px
 * tall, 14.5px, its cells 16px apart and centred, a 1px line under each. The
 * columns are the caller's, each a width, a tone (`secondary`, `strong`) and
 * tabular figures; a cell may hold a link or a badge of its own. Every row
 * shares the list's tracks (BO-979), so an `auto` column is as wide as its
 * widest cell in any row and an empty cell keeps its column: an invoice with
 * no PDF draws its amount on the same edge as the rest. Under 720px a row
 * wraps: the other columns share its first line, still in the tracks every
 * row shares (a `secondary` column's track taken by the cell after it, or
 * before it when it is last), the `fr` ones taking the room, and each
 * `secondary` cell drops to a line of its own under them at 13px. Every
 * colour is a token; every other attribute passes through, to the list or
 * to a row.
 */
export function ColumnList({ columns, rows, className, style, ...rest }: ColumnListProps) {
  const tracks = columns.map((column) => column.width ?? '1fr').join(' ');
  const cellClass = (column: ColumnListColumn) =>
    [
      'anser-column-list__cell',
      fills(column.width ?? '1fr') ? 'anser-column-list__cell--fill' : undefined,
      column.tone === 'secondary' ? 'anser-column-list__cell--secondary' : undefined,
      column.tone === 'strong' ? 'anser-column-list__cell--strong' : undefined,
      column.figures ? 'anser-column-list__cell--figures' : undefined,
    ]
      .filter(Boolean)
      .join(' ');
  return (
    <ul
      className={['anser-column-list', className].filter(Boolean).join(' ')}
      style={{ ...style, '--anser-column-list-columns': tracks } as CSSProperties}
      {...rest}
    >
      {rows.map(({ key, cells, className: rowClass, ...attributes }) => (
        <li key={key} className={['anser-column-list__row', rowClass].filter(Boolean).join(' ')} {...attributes}>
          {columns.map((column, at) => (
            <span key={at} className={cellClass(column)}>
              {cells[at]}
            </span>
          ))}
        </li>
      ))}
    </ul>
  );
}
