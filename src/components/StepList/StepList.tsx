import type { HTMLAttributes, ReactNode } from 'react';

import { Spinner } from '../Spinner/Spinner';

export interface StepListStep {
  /** Stable identity for the row. */
  id: string;
  /** The step, 17px/600: "Connect your calendar". */
  title: string;
  /** One line under it in the secondary colour: what the step is or what was done. */
  note?: ReactNode;
  /**
   * `done`: a green tick and the done words. `next`: the step to take now,
   * washed blue. `waiting`: a spinner beside the action's words, for a step
   * the screen ticks by itself. `todo`: its number and its action, quiet.
   */
  status: 'done' | 'next' | 'waiting' | 'todo';
  /**
   * What sits at the end of the row: a primary `Button` (or a link wearing
   * one) on the next step, a link or words on the others. Not drawn on a
   * done step, which says it is done instead.
   */
  action?: ReactNode;
}

export interface StepListProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
  /** What the list is, for a screen reader: "Steps to get live". */
  label: string;
  /** The steps in order. Each is numbered by its place. */
  steps: StepListStep[];
  /** What a done step says at its end. "Done" by default. */
  doneText?: string;
}

/**
 * Steps to a goal, as the Getting live board draws them: one framed list of
 * rows, each a 32px mark (its number, or a green tick once done), its title
 * and note, and its action at the end; the next step is washed blue. Which
 * step is done is the screen's to say from a real read, never the list's.
 * On a phone the action drops under the words.
 */
export function StepList({ label, steps, doneText = 'Done', className, ...rest }: StepListProps) {
  return (
    <ol className={['anser-step-list', className].filter(Boolean).join(' ')} aria-label={label} {...rest}>
      {steps.map((step, index) => {
        const done = step.status === 'done';
        return (
          <li
            key={step.id}
            className={`anser-step-list__step anser-step-list__step--${step.status}`}
            data-status={step.status}
          >
            <span className="anser-step-list__mark" aria-hidden="true">
              {done ? '✓' : String(index + 1)}
            </span>
            <span className="anser-step-list__words">
              <span className="anser-step-list__title">{step.title}</span>
              {step.note != null && <span className="anser-step-list__note">{step.note}</span>}
            </span>
            {done ? (
              <span className="anser-step-list__done">{doneText}</span>
            ) : step.action != null || step.status === 'waiting' ? (
              <span className="anser-step-list__action">
                {step.status === 'waiting' && <Spinner size="sm" />}
                {step.action}
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
