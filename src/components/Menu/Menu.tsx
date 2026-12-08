import type { ButtonHTMLAttributes, HTMLAttributes, KeyboardEvent, MouseEvent, ReactNode } from 'react';
import { forwardRef, useId, useState } from 'react';

export interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * What the three-dot button opens, for a screen reader, e.g. "Actions for
   * 0121 496 0123". Required: the button carries no words of its own.
   */
  label: string;
  /** A sentence-case heading at the top of the list, e.g. "Actions". */
  heading?: string;
  /** Controlled: whether the list is shown. When set, `defaultOpen` is ignored. */
  open?: boolean;
  /** Initial state for uncontrolled use. Closed by default. */
  defaultOpen?: boolean;
  /**
   * Called with the next state: the button toggles it, and Escape, Tab, a
   * press on an item or a click outside the list close it.
   */
  onOpenChange?: (open: boolean) => void;
  /** Which edge of the button the list lines up with. `end` (the right) by default. */
  align?: 'start' | 'end';
  /** `MenuItem`s, in order. */
  children?: ReactNode;
}

const ITEM = '[role="menuitem"]:not([aria-disabled="true"])';

/**
 * A row's actions behind one three-dot button (the canvas's PhoneHours
 * board): a 44px square that opens a raised list of items, one a danger
 * item in red. One tab stop; the arrow keys, Home and End move through the
 * items, Escape closes the list and puts focus back on the button, and a
 * click outside the list closes it. Rendered in place, with no portal.
 */
export function Menu({
  label,
  heading,
  open,
  defaultOpen = false,
  onOpenChange,
  align = 'end',
  className,
  children,
  ...rest
}: MenuProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const shown = open !== undefined ? open : internal;
  const listId = `${useId()}-menu`;

  const set = (next: boolean) => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  const triggerOf = (from: Element) =>
    from.closest('.anser-menu')?.querySelector<HTMLButtonElement>('.anser-menu__trigger') ?? null;

  const onListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      set(false);
      triggerOf(event.currentTarget)?.focus();
      return;
    }
    if (event.key === 'Tab') {
      set(false);
      return;
    }
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(ITEM));
    if (items.length === 0) return;
    const at = items.indexOf(event.target as HTMLElement);
    const next =
      event.key === 'ArrowDown'
        ? (at + 1) % items.length
        : event.key === 'ArrowUp'
          ? (at - 1 + items.length) % items.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? items.length - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    items[next]?.focus();
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' && !shown) {
      event.preventDefault();
      set(true);
    }
  };

  // A press on an item closes the list after the item's own handler has run.
  const onListClick = (event: MouseEvent<HTMLDivElement>) => {
    const item = (event.target as Element).closest('[role="menuitem"]');
    if (item !== null && item.getAttribute('aria-disabled') !== 'true') set(false);
  };

  return (
    <div className={['anser-menu', className].filter(Boolean).join(' ')} {...rest}>
      <button
        type="button"
        className="anser-menu__trigger"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={shown}
        aria-controls={shown ? listId : undefined}
        onClick={() => set(!shown)}
        onKeyDown={onTriggerKeyDown}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="19" cy="12" r="1.8" />
        </svg>
      </button>
      {shown && (
        <>
          <div className="anser-menu__backdrop" aria-hidden="true" onClick={() => set(false)} />
          <div
            id={listId}
            role="menu"
            aria-label={heading ?? label}
            className={['anser-menu__list', align === 'start' ? 'anser-menu__list--start' : undefined]
              .filter(Boolean)
              .join(' ')}
            onKeyDown={onListKeyDown}
            onClick={onListClick}
          >
            {heading != null && (
              <span className="anser-menu__heading" aria-hidden="true">
                {heading}
              </span>
            )}
            {children}
          </div>
        </>
      )}
    </div>
  );
}

export interface MenuItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'role'> {
  /** `danger` sets the item in red, for the one that removes something. */
  tone?: 'default' | 'danger';
  /** Set to make the item a link instead of a button. */
  href?: string;
  /**
   * Focused when the list opens. Give it to the first item, which the list
   * then starts from for the arrow keys.
   */
  autoFocus?: boolean;
  children?: ReactNode;
}

/**
 * One action in a `Menu`: a 44px row, a link when it has an `href`, a
 * button otherwise. Not a tab stop: the menu's arrow keys reach it.
 */
export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  { tone = 'default', href, type = 'button', className, disabled, children, ...rest },
  ref
) {
  const classes = ['anser-menu__item', tone === 'danger' ? 'anser-menu__item--danger' : undefined, className]
    .filter(Boolean)
    .join(' ');
  if (href !== undefined) {
    const { autoFocus, onClick, id, title } = rest;
    return (
      <a
        role="menuitem"
        tabIndex={-1}
        href={disabled ? undefined : href}
        aria-disabled={disabled ? true : undefined}
        className={classes}
        autoFocus={autoFocus}
        onClick={onClick as unknown as HTMLAttributes<HTMLAnchorElement>['onClick']}
        id={id}
        title={title}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      ref={ref}
      type={type}
      role="menuitem"
      tabIndex={-1}
      disabled={disabled}
      aria-disabled={disabled ? true : undefined}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
});
