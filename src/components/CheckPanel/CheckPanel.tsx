import type { HTMLAttributes, ReactNode } from 'react';
import { Children } from 'react';

import { Icon } from '../Icon/Icon';
import { Spinner } from '../Spinner/Spinner';

export interface CheckPanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'role'> {
  /**
   * The mark beside the words: `waiting` the spinner; `done` a 40px circle in
   * the booked green holding a tick in the surface colour; `late` a 40px
   * circle on the missed wash holding the alert in the missed text colour.
   */
  mark: 'waiting' | 'done' | 'late';
  /** What the check found, e.g. "Waiting for your test call". */
  title: ReactNode;
  /** The words under the title: lines, and a list if there are things to try. */
  children?: ReactNode;
  /** At most one action under the words, e.g. a link worn as a small button. Given more, only the first is drawn. */
  action?: ReactNode;
}

/**
 * A check that reports on its own, as the Getting live board draws the divert
 * check: a status region on the sunken surface, a mark beside a title, its
 * words and at most one action. The glyph is hidden from a screen reader: the
 * title says what the mark shows. Every colour is a token.
 */
export function CheckPanel({ mark, title, children, action, className, ...rest }: CheckPanelProps) {
  const [first] = Children.toArray(action);
  return (
    <div role="status" className={['anser-check-panel', className].filter(Boolean).join(' ')} {...rest}>
      {mark === 'waiting' ? (
        <Spinner />
      ) : (
        <span className={`anser-check-panel__mark anser-check-panel__mark--${mark}`}>
          {mark === 'done' ? <Icon name="check" size={20} strokeWidth={2.6} /> : <Icon name="alert" size={22} />}
        </span>
      )}
      <span className="anser-check-panel__words">
        <strong className="anser-check-panel__title">{title}</strong>
        {children}
        {first !== undefined && <span className="anser-check-panel__action">{first}</span>}
      </span>
    </div>
  );
}
