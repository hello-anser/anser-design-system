import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';
import { buttonClasses } from './buttonClasses';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * What the press does (brand guidelines v1.0, page 9).
   * `primary`: Anser Blue with white words, the screen's one main action.
   * `ink`: dark Ink with white words, every other action that does something.
   * `neutral`: the second choice, white with a hairline (the default).
   * `ghost`: a link in Blue deep.
   * `danger`: red words and a red outline; it opens a confirm.
   * `danger-solid`: solid red, the last press inside that confirm
   * ("Yes, delete it"). It must carry words.
   */
  variant?: 'primary' | 'ink' | 'neutral' | 'ghost' | 'danger' | 'danger-solid';
  /**
   * Type size and padding. Both sizes are 40px tall, and 44px under a
   * finger; `sm` is tighter, for table rows.
   */
  size?: 'sm' | 'md';
  /**
   * A leading icon. Given with no children, the button is icon-only: a
   * square that must carry an `aria-label`.
   */
  icon?: ReactNode;
  /** As wide as what holds it: the one action of a narrow form (BO-798). */
  block?: boolean;
  children?: ReactNode;
}

/**
 * Push button. One blue button a screen, Ink for the rest. Red with an outline opens a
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
