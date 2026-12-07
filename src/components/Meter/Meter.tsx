import type { HTMLAttributes, ReactNode } from 'react';

export interface MeterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What is counted, for a screen reader, in sentence case: "Minutes used". */
  label: string;
  /** How much has been used, e.g. 312. */
  value: number;
  /** How much is included, e.g. 500. The bar is full at this and stays full past it. */
  max: number;
  /**
   * The large figure, 34px/700, as the screen words it ("312"). Without it
   * the value is shown unformatted.
   */
  figure?: ReactNode;
  /** The words beside the figure in the secondary colour: "of 500 used · resets 1 December". */
  caption?: ReactNode;
  /**
   * What a screen reader hears for the figure ("312 of 500"). Without it the
   * two numbers are joined with "of", unformatted.
   */
  valueText?: string;
}

/**
 * How much of an allowance is used, as the Home board's minutes card draws
 * it: a 34px figure with its caption beside it, over a 10px bar filled in
 * Anser Blue on the hairline colour. It is a `meter` to a screen reader. The
 * bar is full at the allowance and stays full past it; the words carry the
 * figure. Every figure comes from the screen: the meter shows what it is given.
 */
export function Meter({ label, value, max, figure, caption, valueText, className, ...rest }: MeterProps) {
  const spoken = valueText ?? `${value} of ${max}`;
  const ratio = max > 0 ? value / max : value > 0 ? 1 : 0;
  const filled = Math.min(1, Math.max(0, Number.isFinite(ratio) ? ratio : 0));
  return (
    <div className={['anser-meter', className].filter(Boolean).join(' ')} {...rest}>
      <div className="anser-meter__head">
        <span className="anser-meter__figure">{figure ?? value}</span>
        {caption != null && <span className="anser-meter__caption">{caption}</span>}
      </div>
      <div
        className="anser-meter__track"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={Math.max(0, max)}
        aria-valuenow={Math.min(Math.max(0, value), Math.max(0, max))}
        aria-valuetext={spoken}
      >
        <div className="anser-meter__fill" style={{ width: `${Math.round(filled * 1000) / 10}%` }} />
      </div>
    </div>
  );
}
