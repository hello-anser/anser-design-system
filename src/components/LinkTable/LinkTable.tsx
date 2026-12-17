import type { AnchorHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from 'react';

/** One column of a `LinkTable`. */
export interface LinkTableColumn {
  /**
   * The column's label: drawn in the head row, and beside the value on a
   * phone, where there is no head row. A screen reader hears it before the
   * value in every width. A `title` column draws no label beside its value.
   */
  label: string;
  /** The column's share of the row, as a grid track: `2fr`, `0.7fr`, `120px`. Default `1fr`. */
  width?: string;
  /**
   * `title` is the row's name: 600 weight, and on a phone the whole first
   * line, with no label. `secondary` is the secondary colour, a last call's
   * date, say. Unset, the text colour at 400.
   */
  tone?: 'title' | 'secondary';
  /** Tabular figures, so numbers and counts line up down the column. */
  figures?: boolean;
}

/** One row of a `LinkTable`: one link, its cells in column order. */
export interface LinkTableRow extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children' | 'title'> {
  /** React's key for the row, a record's id, say. It is not drawn. */
  key: string;
  /** Where the row goes. The whole row is the one link. */
  href: string;
  /** The row's values, one per column, in the columns' order. */
  cells: ReactNode[];
  /** Any `data-…` attribute goes on the row's link. */
  [attribute: `data-${string}`]: string | number | undefined;
}

export interface LinkTableProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The columns, in order: each a label, a width, a tone and figures. */
  columns: LinkTableColumn[];
  /**
   * The rows, each one `<a href>` across every column. `aria-current="true"`
   * draws a row chosen: the blue wash with a 2px inset line.
   */
  rows: LinkTableRow[];
}

/**
 * Rows of links in columns (BO-950), as the Callers board draws its list: a
 * head row of column labels on the sunken surface, then rows that are each
 * one link across the columns the caller hands it, at least 56px tall with a
 * 1px line under each, the chosen one washed blue when
 * `aria-current="true"`. Under 720px the head row goes and each row stacks:
 * the title column on its own line, then every other value with its label
 * beside it. Every colour is a token; every other attribute passes through.
 */
export function LinkTable({ columns, rows, className, style, ...rest }: LinkTableProps) {
  const tracks = columns.map((column) => column.width ?? '1fr').join(' ');
  const cellClass = (column: LinkTableColumn) =>
    [
      'anser-link-table__cell',
      column.tone === 'title' ? 'anser-link-table__cell--title' : undefined,
      column.tone === 'secondary' ? 'anser-link-table__cell--secondary' : undefined,
      column.figures ? 'anser-link-table__cell--figures' : undefined,
    ]
      .filter(Boolean)
      .join(' ');
  return (
    <div
      className={['anser-link-table', className].filter(Boolean).join(' ')}
      style={{ ...style, '--anser-link-table-columns': tracks } as CSSProperties}
      {...rest}
    >
      <div className="anser-link-table__head" aria-hidden="true">
        {columns.map((column, at) => (
          <span key={at}>{column.label}</span>
        ))}
      </div>
      <ul className="anser-link-table__rows">
        {rows.map(({ key, href, cells, className: rowClass, ...attributes }) => (
          <li key={key} className="anser-link-table__item">
            <a className={['anser-link-table__row', rowClass].filter(Boolean).join(' ')} href={href} {...attributes}>
              {columns.map((column, at) => (
                <span key={at} className={cellClass(column)}>
                  {column.tone === 'title' ? (
                    cells[at]
                  ) : (
                    <>
                      <span className="anser-link-table__label">{column.label}</span>{' '}
                      <span className="anser-link-table__value">{cells[at]}</span>
                    </>
                  )}
                </span>
              ))}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
