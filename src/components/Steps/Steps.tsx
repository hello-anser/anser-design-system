import type { HTMLAttributes } from 'react';

export interface StepsProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
  /** What the steps are, for a screen reader: "Sign-up steps". */
  label: string;
  /** The steps' names, in order: "Your details", "Your plan", "Payment", "Ready". */
  steps: string[];
  /**
   * Which step the person is on, counted from 1. The ones before it are done
   * and show a tick; the ones after it show their number, quiet.
   */
  current: number;
}

/**
 * Where a person is in a short flow, as the Sign-up steps board draws it
 * (BO-806): a 28px mark for each step, a green tick once done, ink on the
 * step being taken and a quiet outline after it, joined by a line that turns
 * green up to the step being taken, each step's name under its mark so four
 * fit a 340px panel. Which step is current is the page's to say.
 */
export function Steps({ label, steps, current, className, ...rest }: StepsProps) {
  return (
    <ol
      className={['anser-steps', className].filter(Boolean).join(' ')}
      aria-label={label}
      style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
      {...rest}
    >
      {steps.map((name, index) => {
        const n = index + 1;
        const state = n < current ? 'done' : n === current ? 'current' : 'todo';
        return (
          <li
            key={name}
            className={`anser-steps__step anser-steps__step--${state}`}
            {...(state === 'current' ? { 'aria-current': 'step' as const } : {})}
          >
            <span className="anser-steps__mark" aria-hidden="true">
              {state === 'done' ? '✓' : String(n)}
            </span>
            <span className="anser-steps__name">{name}</span>
          </li>
        );
      })}
    </ol>
  );
}
