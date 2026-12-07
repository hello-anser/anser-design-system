import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { forwardRef } from 'react';

export interface FilterChipProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-pressed'> {
  /** What the chip narrows the list to, e.g. "Booked". */
  label: string;
  /** How many the filter would show, e.g. 11, read as "Booked 11". */
  count?: number | string;
  /** Whether this filter is the one applied. Sets `aria-pressed`. */
  pressed?: boolean;
}

/**
 * A pill that filters a list. Pressed is ink with white words; not
 * pressed is white with a Steel outline. 44px tall.
 */
export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(function FilterChip(
  { label, count, pressed = false, className, type = 'button', ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={pressed}
      className={['anser-filter-chip', pressed ? 'anser-filter-chip--on' : undefined, className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {label}
      {count != null && <span className="anser-filter-chip__count">{count}</span>}
    </button>
  );
});

export interface FilterChipGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'aria-label'> {
  /** What the chips filter, read to a screen reader, e.g. "Show calls". */
  label: string;
  /** The `FilterChip`s, in display order. */
  children?: ReactNode;
}

/** A row of `FilterChip`s, wrapping, 8px apart. */
export function FilterChipGroup({ label, className, children, ...rest }: FilterChipGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={['anser-filter-chips', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}
