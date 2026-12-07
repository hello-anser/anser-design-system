import type { HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

const cls = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ');

/** The board's "More" glyph: three dots on the 24-unit grid. */
const MORE_PATH = 'M5 12h.01M12 12h.01M19 12h.01';

export interface BottomBarProps extends HTMLAttributes<HTMLElement> {
  /**
   * A line above the tabs that is never hidden, such as the "Fixture data"
   * badge on a screen of invented numbers.
   */
  notice?: ReactNode;
  /** The bar's `BottomBarItem`s, and a `BottomBarMore` last. */
  children?: ReactNode;
}

/**
 * The app's navigation on a phone, as the canvas's Phone board draws it: a
 * bar fixed to the foot of the screen, its tabs in equal columns, each a
 * 22px glyph over a 13px label at least 52px tall, the current one in the
 * strong text colour at 600 and the rest secondary, a hairline along its top.
 * The bar shows at every width; the screen decides when it replaces the rail.
 */
export function BottomBar({ notice, className, children, ...rest }: BottomBarProps) {
  return (
    <nav aria-label="Main" {...rest} className={cls('anser-bottom-bar', className)}>
      {notice != null && <div className="anser-bottom-bar__notice">{notice}</div>}
      <div className="anser-bottom-bar__tabs">{children}</div>
    </nav>
  );
}

export interface BottomBarItemProps {
  /** Destination URL. */
  href: string;
  /** The glyph, drawn at 22px: an inline SVG on the 24-unit grid using `currentColor`. */
  icon?: ReactNode;
  /** The current screen: the strong text colour at 600, and `aria-current="page"`. */
  active?: boolean;
  /** Extra classes on the item. */
  className?: string;
  /** The tab's label, e.g. "Calls". */
  children?: ReactNode;
}

/** One tab of the bottom bar: a link, its glyph over its label. */
export const BottomBarItem = forwardRef<HTMLAnchorElement, BottomBarItemProps>(function BottomBarItem(
  { href, icon, active = false, className, children },
  ref
) {
  return (
    <a
      ref={ref}
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cls('anser-bottom-bar__item', active && 'anser-bottom-bar__item--active', className)}
    >
      {icon != null && (
        <span className="anser-bottom-bar__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="anser-bottom-bar__label">{children}</span>
    </a>
  );
});

export interface BottomBarMoreProps {
  /** The tab's label. "More" unless the screen says otherwise. */
  label?: ReactNode;
  /** The glyph. The board's three dots unless one is given. */
  icon?: ReactNode;
  /**
   * Lit as the current tab: the screen being shown is one of those listed
   * inside. It is marked `aria-current="true"`, the current tab of the set;
   * the link inside the sheet is the one marked as the page.
   */
  active?: boolean;
  /** Extra classes on the tab. */
  className?: string;
  /**
   * What the tab opens: a sheet over the screen, above the bar, holding the
   * rest of the app's destinations (`SidebarSection`s of `SidebarItem`s) and
   * anything else the rail would carry, such as the account row.
   */
  children?: ReactNode;
}

/**
 * The bar's last tab, "More": a native disclosure, so it opens and closes
 * with no script, and following a link inside it closes it with the page. Its
 * sheet sits above the bar on the page's surface, scrolls when it is taller
 * than the screen, and carries the destinations the four tabs leave out.
 */
export const BottomBarMore = forwardRef<HTMLDetailsElement, BottomBarMoreProps>(function BottomBarMore(
  { label = 'More', icon, active = false, className, children },
  ref
) {
  return (
    <details ref={ref} className={cls('anser-bottom-bar__more', className)}>
      <summary
        className={cls('anser-bottom-bar__item', active && 'anser-bottom-bar__item--active')}
        // The current page is a link inside the sheet, which carries "page";
        // More itself is the tab that holds it, so it is current in the set
        // of tabs, not the page.
        aria-current={active ? 'true' : undefined}
      >
        <span className="anser-bottom-bar__icon" aria-hidden="true">
          {icon ?? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={MORE_PATH} />
            </svg>
          )}
        </span>
        <span className="anser-bottom-bar__label">{label}</span>
      </summary>
      <div className="anser-bottom-bar__sheet">{children}</div>
    </details>
  );
});
