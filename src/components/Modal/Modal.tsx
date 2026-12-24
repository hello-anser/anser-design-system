import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

import { createModalStack, MODAL_FOCUSABLE, modalClosesOnEscape, modalTabTarget } from './hold';

// The hold's pure functions ship from this module too, so the package carries
// one copy of them: the one the dialog uses is the one a test reads.
export { createModalStack, MODAL_FOCUSABLE, modalClosesOnEscape, modalTabTarget } from './hold';
export type { ModalPageStyle } from './hold';

// Every open overlay in the page, newest last (BO-982): dialogs, and since
// BO-987 drawers too. This module is the one copy of it in the package (the
// drawer's module imports it from here), so there is one stack however many
// places import `Modal` or `Drawer`.
const stack = createModalStack();

/**
 * Holds the keyboard and the page for an open overlay's panel (BO-982, shared
 * with `Drawer` since BO-987): focus moves to the panel, Tab and Shift+Tab
 * stay inside it, Escape calls `close.current` when there is one, the page
 * behind does not scroll, and the returned function gives all of it back,
 * focus to what had it. Only the newest open overlay answers keys. `overlays`
 * is the page's one stack; it is a parameter only so a test can see it.
 */
export function holdOverlay(
  node: HTMLElement,
  close: { readonly current: (() => void) | undefined },
  overlays: ReturnType<typeof createModalStack> = stack
): () => void {
  const doc = node.ownerDocument;
  const view = doc.defaultView;
  const isElement = (value: unknown): value is HTMLElement => view != null && value instanceof view.HTMLElement;
  const isNode = (value: unknown): value is Node => view != null && value instanceof view.Node;
  const page = doc.documentElement.style;
  const token = {};
  const before = isElement(doc.activeElement) ? doc.activeElement : null;
  overlays.push(token, page);
  if (!node.contains(doc.activeElement)) node.focus({ preventScroll: true });

  const reachable = () =>
    Array.from(node.querySelectorAll<HTMLElement>(MODAL_FOCUSABLE)).filter((el) => el.getClientRects().length > 0);

  const onKeyDown = (event: KeyboardEvent) => {
    if (!overlays.isTop(token) || event.defaultPrevented) return;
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
  // Focus that lands outside the newest overlay (a click on the scrim, say) comes back to it.
  const onFocusIn = (event: FocusEvent) => {
    if (overlays.isTop(token) && isNode(event.target) && !node.contains(event.target)) node.focus({ preventScroll: true });
  };
  doc.addEventListener('keydown', onKeyDown);
  doc.addEventListener('focusin', onFocusIn);
  return () => {
    doc.removeEventListener('keydown', onKeyDown);
    doc.removeEventListener('focusin', onFocusIn);
    overlays.remove(token, page);
    if (before?.isConnected) before.focus({ preventScroll: true });
  };
}

/**
 * `holdOverlay` for a panel that can be in the page and not drawn (BO-987):
 * Set-up's hand-over drawer is drawn open inside a wrapper it hides until its
 * button is pressed, so its panel is mounted while nobody can see it. The hold
 * is taken while the panel is drawn and given back while it is not, read as it
 * changes: a `MutationObserver` on the panel's ancestors sees a wrapper's
 * `hidden`, `class` or `style` change as it is made, and a `ResizeObserver`
 * sees the panel go from no box to a box by any other route, so a hidden
 * drawer neither takes focus nor stops the page scrolling.
 */
export function holdOverlayWhileShown(
  node: HTMLElement,
  close: { readonly current: (() => void) | undefined },
  overlays: ReturnType<typeof createModalStack> = stack
): () => void {
  const view = node.ownerDocument.defaultView;
  let release: (() => void) | null = null;
  const sync = () => {
    const shown = node.getClientRects().length > 0;
    if (shown && release === null) release = holdOverlay(node, close, overlays);
    else if (!shown && release !== null) {
      release();
      release = null;
    }
  };
  sync();
  const observers: { disconnect(): void }[] = [];
  if (view?.MutationObserver) {
    const ancestors = new view.MutationObserver(sync);
    for (let el = node.parentElement; el; el = el.parentElement) {
      ancestors.observe(el, { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
    }
    observers.push(ancestors);
  }
  if (view?.ResizeObserver) {
    const box = new view.ResizeObserver(sync);
    box.observe(node);
    observers.push(box);
  }
  return () => {
    for (const observer of observers) observer.disconnect();
    release?.();
    release = null;
  };
}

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
    return holdOverlay(node, close);
  }, []);

  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label={title} className={className} style={style} tabIndex={-1}>
      {children}
    </div>
  );
}
