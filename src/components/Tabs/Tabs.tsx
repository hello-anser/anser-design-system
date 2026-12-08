import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export interface TabsProps extends Omit<HTMLAttributes<HTMLElement>, 'aria-label'> {
  /** What the tabs choose between, read to a screen reader, e.g. "Knowledge". */
  label: string;
  /** The `Tab`s, in display order. */
  children?: ReactNode;
}

/**
 * A row of tabs that are links: each one is its own address, so a tab can be
 * bookmarked, opened in a new tab and works with no JavaScript. The current
 * one is ink and underlined in Anser Blue; the others are grey.
 */
export function Tabs({ label, className, children, ...rest }: TabsProps) {
  return (
    <nav aria-label={label} className={['anser-tabs', className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </nav>
  );
}

export interface TabProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'aria-current'> {
  /** Where the tab goes, e.g. "?tab=answers". */
  href: string;
  /** Whether this is the tab being shown. Sets `aria-current="page"`. */
  current?: boolean;
  /** How many the tab holds, shown after its words as "(4)". Nothing is shown when absent. */
  count?: number | string;
  /** The tab's words, e.g. "Your answers". */
  children?: ReactNode;
}

/** One tab in a `Tabs` row: a link, 44px tall. */
export function Tab({ href, current = false, count, className, children, ...rest }: TabProps) {
  return (
    <a
      href={href}
      aria-current={current ? 'page' : undefined}
      className={['anser-tabs__tab', current ? 'anser-tabs__tab--current' : undefined, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
      {count != null && <span className="anser-tabs__count">({count})</span>}
    </a>
  );
}
