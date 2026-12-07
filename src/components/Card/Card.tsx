import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Card heading, 17px/600. Omit for a bare card. */
  title?: string;
  /** A 13px line under the title, e.g. "Latest first, answered by Anser". */
  note?: string;
  /** Right-aligned slot in the title row, typically a Button or Badge. */
  actions?: ReactNode;
  /**
   * What the card is for, as the canvas's Parts board draws it.
   * `outline` (the default): white with an outline, for something you
   * change or a list you work in. `grey`: a summary you only read.
   * `blue`: one nudge a page, never more.
   */
  tone?: 'outline' | 'grey' | 'blue';
  /**
   * Apply the standard 20px padding. Set `false` when the card wraps
   * edge-to-edge content such as a table or call list.
   */
  padded?: boolean;
  /** Card content. */
  children?: ReactNode;
}

/** A card: 20px radius, the tone saying whether you change it or read it. */
export function Card({
  title,
  note,
  actions,
  tone = 'outline',
  padded = true,
  className,
  children,
  ...rest
}: CardProps) {
  const hasHead = title != null || note != null || actions != null;

  return (
    <div
      className={['anser-card', `anser-card--${tone}`, padded ? 'anser-card--padded' : '', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {hasHead && (
        <div className="anser-card__head">
          <div className="anser-card__heading">
            {title != null && <div className="anser-card__title">{title}</div>}
            {note != null && <div className="anser-card__note">{note}</div>}
          </div>
          {actions != null && <div className="anser-card__actions">{actions}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
