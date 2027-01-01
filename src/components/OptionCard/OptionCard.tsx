import type { ButtonHTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { forwardRef, useState } from 'react';

export interface OptionCardProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onChange'> {
  /** The choice, e.g. "After no answer". */
  label: string;
  /** An optional 13px line under the label. */
  note?: string;
  /**
   * An optional price, 14.5px and 600, as the AdminCustomerNew board draws a
   * plan's. A card with a price is that board's tile: a column, 8px between
   * its parts and 16px padding, its first row the label at 16px with the ring
   * at that row's far end, then the price, then the lines.
   */
  price?: string;
  /** Optional lines under the price, each its own 13px line, as the board lists what a plan includes. */
  lines?: readonly string[];
  /** Whether this is the chosen one. Sets `aria-checked`. */
  checked?: boolean;
}

/**
 * One choice of a few, as a card with a radio ring. The chosen one is
 * washed blue with a Blue deep outline. Use inside `OptionCardGroup`,
 * which owns the choosing and the arrow keys.
 */
export const OptionCard = forwardRef<HTMLButtonElement, OptionCardProps>(function OptionCard(
  { label, note, price, lines, checked = false, className, type = 'button', ...rest },
  ref
) {
  const priced = price != null;
  const ring = (
    <span className="anser-option-card__ring" aria-hidden="true">
      {checked && <span className="anser-option-card__dot" />}
    </span>
  );
  const noteLine = note != null && <span className="anser-option-card__note">{note}</span>;
  const lineList = lines != null && lines.length > 0 && (
    <span className="anser-option-card__lines">
      {lines.map((line, i) => (
        <span key={i} className="anser-option-card__line">
          {line}
        </span>
      ))}
    </span>
  );
  return (
    <button
      ref={ref}
      type={type}
      role="radio"
      aria-checked={checked}
      className={[
        'anser-option-card',
        priced ? 'anser-option-card--priced' : undefined,
        checked ? 'anser-option-card--on' : undefined,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {priced ? (
        // The AdminCustomerNew board's plan tile: the label and the ring in
        // one row, the ring at its far end, then the price and the lines.
        <>
          <span className="anser-option-card__head">
            <span className="anser-option-card__label">{label}</span>
            {ring}
          </span>
          {noteLine}
          <span className="anser-option-card__price">{price}</span>
          {lineList}
        </>
      ) : (
        <>
          {ring}
          <span className="anser-option-card__text">
            <span className="anser-option-card__label">{label}</span>
            {noteLine}
            {lineList}
          </span>
        </>
      )}
    </button>
  );
});

export interface OptionCardGroupProps {
  /** What is being chosen, read to a screen reader, e.g. "When Anser answers". */
  label: string;
  /** The choices, in display order. `value` is the identity, `label` what the owner reads. */
  options: Array<{
    label: string;
    value: string;
    note?: string;
    price?: string;
    lines?: readonly string[];
    disabled?: boolean;
  }>;
  /** Controlled chosen value. When set, the group follows this prop and `defaultValue` is ignored. */
  value?: string;
  /** Initial chosen value for uncontrolled use. */
  defaultValue?: string;
  /** Called with the chosen option's `value`. */
  onChange?: (value: string) => void;
  /** Set to post the chosen value with a plain form, as a hidden input of this name. */
  name?: string;
  /** How many cards a row. 2 by default. */
  columns?: number;
  /** Extra class on the root element. */
  className?: string;
  /** Extra content after the cards, rarely needed. */
  children?: ReactNode;
}

/**
 * A radio group of `OptionCard`s: one tab stop, the arrow keys move the
 * choice, and a `name` posts it with the form.
 */
export function OptionCardGroup({
  label,
  options,
  value,
  defaultValue,
  onChange,
  name,
  columns = 2,
  className,
  children,
}: OptionCardGroupProps) {
  const [internal, setInternal] = useState<string | undefined>(defaultValue);
  const chosen = value !== undefined ? value : internal;
  const enabled = options.filter((o) => !o.disabled);
  const tabStop = enabled.some((o) => o.value === chosen) ? chosen : enabled[0]?.value;
  // Priced cards are the AdminCustomerNew board's plan tiles, 12px apart.
  const priced = options.some((o) => o.price != null);

  const choose = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step === undefined || enabled.length === 0) return;
    event.preventDefault();
    // Move from the card that has focus, which is the chosen one unless
    // nothing is chosen yet; fall back to the chosen card.
    const radios = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
    const focused = options[radios.indexOf(event.target as HTMLButtonElement)];
    const from = enabled.findIndex((o) => o === focused || (focused === undefined && o.value === chosen));
    const next = enabled[(Math.max(0, from) + step + enabled.length) % enabled.length];
    choose(next.value);
    radios[options.indexOf(next)]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={['anser-option-cards', priced ? 'anser-option-cards--priced' : undefined, className]
        .filter(Boolean)
        .join(' ')}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      onKeyDown={onKeyDown}
    >
      {options.map((option) => (
        <OptionCard
          key={option.value}
          label={option.label}
          note={option.note}
          price={option.price}
          lines={option.lines}
          checked={option.value === chosen}
          disabled={option.disabled}
          tabIndex={option.value === tabStop ? 0 : -1}
          onClick={() => choose(option.value)}
        />
      ))}
      {name != null && <input type="hidden" name={name} value={chosen ?? ''} />}
      {children}
    </div>
  );
}
