import type { HTMLAttributes, MouseEventHandler, ReactNode, Ref } from 'react';
import { forwardRef } from 'react';
import { Wordmark } from '../Wordmark/Wordmark';

/** The canvas's Sidebar board (BO-785): 248px open, 94px folded. */
const OPEN_WIDTH = 248;
const FOLDED_WIDTH = 94;

/** The board's fold glyphs: two chevrons pointing the way the rail will go. */
const FOLD_PATH = 'M11 7l-5 5 5 5M18 7l-5 5 5 5';
const UNFOLD_PATH = 'M6 7l5 5-5 5M13 7l5 5-5 5';

const cls = (...names: Array<string | false | null | undefined>) => names.filter(Boolean).join(' ');

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /**
   * Slot at the top of the open rail. Defaults to the Anser wordmark at
   * 26px, as the board places it; pass `null` to render no header at all.
   * Folded, the rail shows the mark alone whatever this holds.
   */
  header?: ReactNode;
  /**
   * Slot pinned to the bottom of the rail: a `SidebarAccount`, the board's
   * account row.
   */
  footer?: ReactNode;
  /** Pixel width of the open rail. The board's is 248. */
  width?: number;
  /**
   * Folded: 94px, the mark alone, each item its icon alone (its words stay
   * for a screen reader), section labels and counts hidden, the account row
   * its initials. Controlled; the screen keeps the state.
   */
  collapsed?: boolean;
  /**
   * Called with the state the rail is asked to take. Given, the rail draws
   * its fold tab (and, folded, makes the mark open it); without it there is
   * nothing to press and the rail stays as `collapsed` says.
   */
  onCollapsedChange?: (collapsed: boolean) => void;
  /**
   * `staff`: the staff rail, always dark whatever the page's theme, with a
   * "Staff" chip beside the wordmark.
   */
  tone?: 'default' | 'staff';
  /** `SidebarSection`s (or bare `SidebarItem`s). */
  children?: ReactNode;
}

/**
 * The app's left navigation rail, as the canvas draws it: 248px, folding to
 * 94px with a tab on its edge, the wordmark on top (the mark alone when
 * folded), the nav, and the account row pinned to the foot. The staff tone
 * is always dark. Colours only from the semantic tokens, so both themes hold.
 */
export function Sidebar({
  header,
  footer,
  width = OPEN_WIDTH,
  collapsed = false,
  onCollapsedChange,
  tone = 'default',
  className,
  style,
  children,
  ...rest
}: SidebarProps) {
  const staff = tone === 'staff';
  const foldable = onCollapsedChange !== undefined;
  const railWidth = collapsed ? FOLDED_WIDTH : width;
  const openHeader = header === undefined ? <Wordmark size={26} /> : header;
  const mark = <Wordmark variant="icon" size={24} />;
  const foldLabel = collapsed ? 'Open the menu' : 'Fold the menu';

  let headerContent: ReactNode = null;
  if (header !== null) {
    headerContent = collapsed ? (
      foldable ? (
        <button
          type="button"
          className="anser-sidebar__open"
          aria-label="Open the menu"
          title="Open the menu"
          onClick={() => onCollapsedChange?.(false)}
        >
          {mark}
        </button>
      ) : (
        mark
      )
    ) : (
      <>
        {openHeader}
        {staff && <span className="anser-sidebar__chip">Staff</span>}
      </>
    );
  }

  return (
    <aside
      className={cls(
        'anser-sidebar',
        collapsed && 'anser-sidebar--collapsed',
        staff && 'anser-sidebar--staff',
        className
      )}
      // The staff rail takes the dark theme's tokens on its own element, so
      // everything inside it reads dark on a light page too.
      data-theme={staff ? 'dark' : undefined}
      style={{ width: railWidth, flex: `0 0 ${railWidth}px`, ...style }}
      {...rest}
    >
      {headerContent != null && (
        <div className="anser-sidebar__header">
          <div className="anser-sidebar__brand">{headerContent}</div>
        </div>
      )}
      <nav className="anser-sidebar__nav" aria-label={staff ? 'Staff' : 'Main'}>
        {children}
      </nav>
      {footer != null && <div className="anser-sidebar__footer">{footer}</div>}
      {foldable && (
        <button
          type="button"
          className="anser-sidebar__fold"
          aria-expanded={!collapsed}
          aria-label={foldLabel}
          title={foldLabel}
          onClick={() => onCollapsedChange?.(!collapsed)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={collapsed ? UNFOLD_PATH : FOLD_PATH} />
          </svg>
        </button>
      )}
    </aside>
  );
}

export interface SidebarSectionProps {
  /** The group's heading, in sentence case, e.g. "Your receptionist". */
  label: string;
  /** A glyph before the label, such as the lock on "Superadmin only". */
  icon?: ReactNode;
  /** Extra classes on the section wrapper. */
  className?: string;
  /** The section's `SidebarItem`s. */
  children?: ReactNode;
}

/**
 * A labelled group of sidebar items: the label 13px/600 in the secondary
 * text colour, 24px of air above the group. Folded, the label is kept for
 * a screen reader and hidden from the eye.
 */
export function SidebarSection({ label, icon, className, children }: SidebarSectionProps) {
  return (
    <div className={cls('anser-sidebar-section', className)}>
      <div className="anser-sidebar-section__label">
        {icon != null && (
          <span className="anser-sidebar-section__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        {label}
      </div>
      {children}
    </div>
  );
}

export interface SidebarItemProps {
  /**
   * Marks the current screen: the raised fill, a hairline ring and the
   * strong text colour. Exactly one item per rail should be active.
   */
  active?: boolean;
  /** Leading glyph, drawn at 20px: an inline SVG using `currentColor`. */
  icon?: ReactNode;
  /** Right-aligned slot, e.g. a count `Badge` for today's calls. Hidden when folded. */
  badge?: ReactNode;
  /** Click handler. Without `href` the item renders as a `<button>`. */
  onClick?: MouseEventHandler<HTMLElement>;
  /** Destination URL. When set the item renders as an `<a>`. */
  href?: string;
  /** A tooltip: the label, for a folded rail that shows only the icon. */
  title?: string;
  /** Extra classes on the item. */
  className?: string;
  /** The item label, e.g. "Calls". */
  children?: ReactNode;
}

/**
 * One destination in the sidebar: 44px tall, 15px words, a 12px radius, as
 * the board draws it. The active item is the raised fill with a hairline
 * ring; the rest are the secondary text colour.
 */
export const SidebarItem = forwardRef<HTMLElement, SidebarItemProps>(function SidebarItem(
  { active = false, icon, badge, onClick, href, title, className, children },
  ref
) {
  const itemClass = cls('anser-sidebar-item', active && 'anser-sidebar-item--active', className);

  const content = (
    <>
      {icon != null && (
        <span className="anser-sidebar-item__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className="anser-sidebar-item__label">{children}</span>
      {badge != null && <span className="anser-sidebar-item__badge">{badge}</span>}
    </>
  );

  if (href != null) {
    return (
      <a
        ref={ref as Ref<HTMLAnchorElement>}
        className={itemClass}
        href={href}
        title={title}
        onClick={onClick}
        aria-current={active ? 'page' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type="button"
      className={itemClass}
      title={title}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
    >
      {content}
    </button>
  );
});

export interface SidebarAccountProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** One or two letters in the circle: the signed-in person's initials. */
  initials: string;
  /** The first line, 15px/600: the business, or on the staff rail the person. */
  name: ReactNode;
  /** The second line, quieter: "Sean Doyle · Owner", or a role. */
  detail?: ReactNode;
  /**
   * A label above the row that the rail never hides, folded or not, such as
   * "Fixture data" on a screen of invented numbers.
   */
  badge?: ReactNode;
  /** Under the words, on its own line: Sign out. Hidden while the rail is folded, as the board draws it. */
  action?: ReactNode;
}

/**
 * The account row at the foot of the rail: the initials in a circle, then
 * the business (or the person) and a quieter second line, and an action such
 * as Sign out. Folded, the initials alone show; the words stay for a screen
 * reader.
 */
export function SidebarAccount({
  initials,
  name,
  detail,
  badge,
  action,
  className,
  ...rest
}: SidebarAccountProps) {
  return (
    <div className={cls('anser-sidebar-account', className)} {...rest}>
      {badge != null && <div className="anser-sidebar-account__badge">{badge}</div>}
      <div className="anser-sidebar-account__row">
        <span className="anser-sidebar-account__initials" aria-hidden="true">
          {initials}
        </span>
        <span className="anser-sidebar-account__text">
          <span className="anser-sidebar-account__name">{name}</span>
          {detail != null && <span className="anser-sidebar-account__detail">{detail}</span>}
        </span>
        {action != null && <span className="anser-sidebar-account__action">{action}</span>}
      </div>
    </div>
  );
}
