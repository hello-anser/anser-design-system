import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { buttonClasses } from './buttonClasses';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * What the press does, as the canvas's Parts board draws it.
   * `primary`: the main action, Anser Blue with ink text, one a section.
   * `neutral`: the second action, white with a Steel outline (the default).
   * `ghost`: a link in Blue Deep.
   * `danger`: red words and a red outline; it opens a confirm.
   * `danger-solid`: solid red, the last press inside that confirm
   * ("Yes, delete it"). It must carry words.
   */
  variant?: 'primary' | 'neutral' | 'ghost' | 'danger' | 'danger-solid';
  /**
   * Type size and padding. Both sizes are at least 44px tall, the board's
   * one size for anything you press; `sm` is tighter, for table rows.
   */
  size?: 'sm' | 'md';
  /**
   * A leading icon. Given with no children, the button is icon-only: a
   * 44px square that must carry an `aria-label`.
   */
  icon?: ReactNode;
  /** As wide as what holds it: the one action of a narrow form (BO-798). */
  block?: boolean;
  children?: ReactNode;
}

/**
 * Push button. One blue button a section; red with an outline opens a
 * confirm, and solid red is the last press inside it.
 *
 * Throws when it would render with no words for a screen reader: an
 * icon-only button with no `aria-label` (or `aria-labelledby`), or a
 * `danger-solid` button with no visible words. Both are a defect the
 * page would ship silently otherwise.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'neutral', size = 'md', icon, block = false, className, children, ...rest },
  ref
) {
  const classes = buttonClasses('Button', 'button', {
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
    <button ref={ref} className={classes} {...rest}>
      {icon != null && (
        <span className="anser-btn__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </button>
  );
});
