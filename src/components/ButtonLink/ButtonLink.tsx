import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { buttonClasses } from '../Button/buttonClasses';

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Where the link goes. A link drawn as a button always goes somewhere. */
  href: string;
  /** As `Button`'s: `primary`, `ink`, `neutral` (the default), `ghost`, `danger`, `danger-solid`. */
  variant?: 'primary' | 'ink' | 'neutral' | 'ghost' | 'danger' | 'danger-solid';
  /** As `Button`'s: both 40px tall (44px under a finger), `sm` tighter for table rows. */
  size?: 'sm' | 'md';
  /**
   * A leading icon. Given with no children, the link is icon-only: a
   * square that must carry an `aria-label`.
   */
  icon?: ReactNode;
  /** As wide as what holds it, as `Button`'s `block`. */
  block?: boolean;
  children?: ReactNode;
}

/**
 * A link drawn as a button (BO-925): an `<a href>` wearing exactly the
 * classes `Button` draws for the same `variant`, `size`, `icon` and
 * `block`, with no underline. Use it where pressing goes to another page
 * or place ("Ring back", "Export", "Get your Anser number"); use `Button`
 * where pressing does something here. Every other anchor attribute
 * (`data-…`, `aria-…`, `target`, `rel`) passes through.
 *
 * Throws as `Button` does: an icon-only link with no `aria-label` (or
 * `aria-labelledby`), or a `danger-solid` link with no visible words.
 */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(function ButtonLink(
  { href, variant = 'neutral', size = 'md', icon, block = false, className, children, ...rest },
  ref
) {
  const classes = buttonClasses('ButtonLink', 'link', {
    variant,
    size,
    icon,
    block,
    className,
    children,
    label: rest['aria-label'],
    labelledBy: rest['aria-labelledby'],
  });

  return (
    <a ref={ref} className={classes} href={href} {...rest}>
      {icon != null && (
        <span className="anser-btn__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </a>
  );
});
