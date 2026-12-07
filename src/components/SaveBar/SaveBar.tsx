import type { HTMLAttributes, ReactNode } from 'react';

import { Button } from '../Button/Button';

export interface SaveBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'role' | 'children'> {
  /**
   * How many fields on the screen differ from what is saved. The bar is
   * there only while something is: at zero (or anything that is not a
   * count of one or more) it renders nothing.
   */
  changes: number;
  /** Puts every field back as it was saved. The undo button, in the Missed colour. */
  onDiscard?: () => void;
  /** Saves the changes. */
  onSave?: () => void;
  /** The words on the save button. "Save", or "Publish" where the screen publishes. */
  saveLabel?: string;
  /** A save is under way: both buttons wait until it answers. */
  saving?: boolean;
  /** Why the last save did not go through, under the count. The count stays. */
  message?: ReactNode;
}

/**
 * The bar that appears when a screen has unsaved changes: the count ("1
 * change"), an undo that discards them, and Save. It is not there at zero,
 * so a screen never carries a Save button with nothing to save. It is a
 * status region, so the count is read out as it changes.
 */
export function SaveBar({
  changes,
  onDiscard,
  onSave,
  saveLabel = 'Save',
  saving = false,
  message,
  className,
  ...rest
}: SaveBarProps) {
  if (!(changes >= 1)) return null;

  return (
    <div role="status" className={['anser-save-bar', className].filter(Boolean).join(' ')} {...rest}>
      <span className="anser-save-bar__text">
        <span className="anser-save-bar__count">{changes === 1 ? '1 change' : `${changes} changes`}</span>
        {message ? <span className="anser-save-bar__message">{message}</span> : null}
      </span>
      <Button
        type="button"
        variant="neutral"
        aria-label="Discard changes"
        title="Discard changes"
        className="anser-save-bar__discard"
        disabled={saving}
        onClick={onDiscard}
        icon={
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
          </svg>
        }
      />
      <Button type="button" variant="primary" disabled={saving} onClick={onSave}>
        {saveLabel}
      </Button>
    </div>
  );
}
