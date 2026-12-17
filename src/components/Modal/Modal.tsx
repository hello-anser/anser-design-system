import type { ReactNode } from 'react';

export interface ModalProps {
  /** Whether the dialog is shown. When `false` the component renders nothing. */
  open: boolean;
  /**
   * Called by the Close button and by a click on the scrim. Wire it to set
   * `open` to false. Given, the head draws a 44px Close button; left out,
   * it draws none and the dialog is closed only from its own footer.
   */
  onClose?: () => void;
  /** Dialog heading, the question the dialog asks, 27px/600 as the page's own headings. */
  title?: string;
  /** A sentence under the title, 15px in the secondary colour, 6px under it. */
  lede?: ReactNode;
  /** The Close button's words for a screen reader. "Close" by default. */
  closeLabel?: string;
  /**
   * Right-aligned action row, its buttons 12px apart. Compose from `Button`:
   * a ghost dismiss plus the one action that answers the title.
   */
  footer?: ReactNode;
  /** Dialog width in pixels. Defaults to 520; it never exceeds the viewport. */
  width?: number;
  /** Extra class on the dialog panel. */
  className?: string;
  /** Body content. */
  children?: ReactNode;
}

/**
 * Centered dialog over a dark scrim, rendered in place (no portal), as the
 * canvas draws every dialog (BO-980, `NumberModals` and `VoiceLibrary`): 32px
 * of padding and 20px between its head, body and footer; the head a 27px
 * title with an optional sentence under it and, given `onClose`, a 44px
 * Close button. Keep it to one decision: a title, a short body, a footer
 * with a ghost dismiss and a single weighted action.
 */
export function Modal({
  open,
  onClose,
  title,
  lede,
  closeLabel = 'Close',
  footer,
  width = 520,
  className,
  children,
}: ModalProps) {
  if (!open) return null;

  const hasHead = title != null || lede != null || onClose != null;

  return (
    <div className="anser-modal">
      <div className="anser-modal__scrim" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={['anser-modal__dialog', className].filter(Boolean).join(' ')}
        style={{ width }}
      >
        {hasHead && (
          <div className={['anser-modal__head', lede != null ? 'anser-modal__head--lede' : undefined].filter(Boolean).join(' ')}>
            {(title != null || lede != null) && (
              <div className="anser-modal__words">
                {title != null && <h2 className="anser-modal__title">{title}</h2>}
                {lede != null && <p className="anser-modal__lede">{lede}</p>}
              </div>
            )}
            {onClose != null && (
              <button type="button" className="anser-modal__close" aria-label={closeLabel} onClick={onClose}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            )}
          </div>
        )}
        <div className="anser-modal__body">{children}</div>
        {footer != null && <div className="anser-modal__footer">{footer}</div>}
      </div>
    </div>
  );
}
