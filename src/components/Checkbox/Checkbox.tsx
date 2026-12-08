import type { InputHTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'children'> {
  /**
   * The words beside the box, which may hold links: "I agree to the terms and
   * have read the privacy policy." Pressing the words ticks the box.
   */
  children: ReactNode;
}

/**
 * A box to tick, as the Sign up board draws its terms line (BO-806): a real
 * `<input type="checkbox">`, so a form posts it and a browser can require it,
 * 20px with a Blue Deep tick, beside its words in a row at least 44px tall.
 * A setting that is on or off is a `Switch`, never this; this is for a
 * statement a person agrees to.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { children, className, ...rest },
  ref,
) {
  return (
    <label className={['anser-checkbox', className].filter(Boolean).join(' ')}>
      {/* `type` and the class after the rest, so neither can be passed over. */}
      <input ref={ref} {...rest} type="checkbox" className="anser-checkbox__box" />
      <span className="anser-checkbox__words">{children}</span>
    </label>
  );
});
