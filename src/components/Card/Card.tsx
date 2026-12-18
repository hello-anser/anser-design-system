import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Card heading, 21px/600 (17px on a `small` card). Omit for a bare card. */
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
   * Apply the standard padding, 24px (20px on a `small` card). Set `false`
   * when the card wraps edge-to-edge content such as a table or call list.
   */
  padded?: boolean;
  /**
   * `page` (the default) is the card every page board draws (Settings,
   * Call settings, Billing, Home and the rest; BO-992): 24px of padding and a
   * 21px title. `small` is the smaller card the Calls board draws beside a
   * call and the Knowledge board draws for a question to answer: 20px of
   * padding and a 17px title. Only `small` adds a class.
   */
  size?: 'page' | 'small';
  /** Card content. */
  children?: ReactNode;
}

/**
 * A card as the canvas's page boards draw it: 20px radius, 24px of padding
 * and a 21px title, or the Calls and Knowledge boards' small card (20px,
 * 17px); the tone says whether you change it or read it.
 */
export function Card({
  title,
  note,
  actions,
  tone = 'outline',
  padded = true,
  size = 'page',
  className,
  children,
  ...rest
}: CardProps) {
  const hasHead = title != null || note != null || actions != null;

  return (
    <div
      className={[
        'anser-card',
        `anser-card--${tone}`,
        padded ? 'anser-card--padded' : '',
        size === 'small' ? 'anser-card--small' : '',
        className,
      ]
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
