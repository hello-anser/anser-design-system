import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

import { createModalStack, MODAL_FOCUSABLE, modalClosesOnEscape, modalTabTarget } from './hold';

// The hold's pure functions ship from this module too, so the package carries
// one copy of them: the one the dialog uses is the one a test reads.
export { createModalStack, MODAL_FOCUSABLE, modalClosesOnEscape, modalTabTarget } from './hold';
export type { ModalPageStyle } from './hold';

// Every open dialog in the page, newest last (BO-982). This module is the
// package's one client component, so there is one stack however many places
// import `Modal`.
const stack = createModalStack();

export interface ModalProps {
  /** Whether the dialog is shown. When `false` the component renders nothing. */
  open: boolean;
  /**
   * Called by the Close button, by a click on the scrim and by Escape. Wire it
   * to set `open` to false. Given, the head draws a 44px Close button; left
   * out, it draws none, Escape does nothing, and the dialog is closed only
   * from its own footer.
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
 *
 * While open it holds the keyboard and the page (BO-982): focus moves to the
 * panel as it opens, Tab and Shift+Tab stay inside it, Escape calls `onClose`
 * when one is given, the page behind does not scroll, and focus goes back to
 * what had it when the dialog closes.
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
      <ModalPanel
        title={title}
        className={['anser-modal__dialog', className].filter(Boolean).join(' ')}
        style={{ width }}
        onClose={onClose}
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
      </ModalPanel>
    </div>
  );
}

interface ModalPanelProps {
  title?: string;
  className: string;
  style: CSSProperties;
  onClose?: () => void;
  children?: ReactNode;
}

/** The dialog panel, which holds the keyboard and the page while it is drawn. */
function ModalPanel({ title, className, style, onClose, children }: ModalPanelProps) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const node = panel.current;
    if (!node) return;
    const doc = node.ownerDocument;
    const page = doc.documentElement.style;
    const token = {};
    const before = doc.activeElement instanceof HTMLElement ? doc.activeElement : null;
    stack.push(token, page);
    if (!node.contains(doc.activeElement)) node.focus({ preventScroll: true });

    const reachable = () =>
      Array.from(node.querySelectorAll<HTMLElement>(MODAL_FOCUSABLE)).filter((el) => el.getClientRects().length > 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (!stack.isTop(token) || event.defaultPrevented) return;
      if (event.key === 'Tab') {
        const controls = reachable();
        const target = modalTabTarget(controls.length, controls.indexOf(doc.activeElement as HTMLElement), event.shiftKey);
        if (target === null && node.contains(doc.activeElement)) return;
        event.preventDefault();
        (target === null || target === -1 ? node : controls[target]).focus();
        return;
      }
      if (modalClosesOnEscape(event.key, close.current)) {
        event.preventDefault();
        close.current?.();
      }
    };
    // Focus that lands outside the newest dialog (a click on the scrim, say) comes back to it.
    const onFocusIn = (event: FocusEvent) => {
      if (stack.isTop(token) && event.target instanceof Node && !node.contains(event.target)) node.focus({ preventScroll: true });
    };
    doc.addEventListener('keydown', onKeyDown);
    doc.addEventListener('focusin', onFocusIn);
    return () => {
      doc.removeEventListener('keydown', onKeyDown);
      doc.removeEventListener('focusin', onFocusIn);
      stack.remove(token, page);
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, []);

  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label={title} className={className} style={style} tabIndex={-1}>
      {children}
    </div>
  );
}
