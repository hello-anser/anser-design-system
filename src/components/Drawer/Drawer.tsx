import { useEffect, useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';

// The page's one overlay stack lives in Modal's module, so a dialog opened over
// a drawer answers Tab and Escape first and the page's scroll comes back once
// (BO-987). The drawer holds only while its panel is drawn, because a caller
// may mount it open inside a wrapper it hides (Set-up's hand-over drawer).
import { holdOverlayWhileShown } from '../Modal/Modal';

export interface DrawerProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'role'> {
  /** Whether the drawer is shown. When `false` the component renders nothing. */
  open: boolean;
  /** Called by the close button, by a click on the scrim and by Escape. Wire it to set `open` to false. */
  onClose?: () => void;
  /** The drawer's heading: what it sets, e.g. "Angry caller". */
  title: string;
  /** One sentence under the heading saying what the drawer decides. */
  description?: ReactNode;
  /**
   * The action row at the foot, right-aligned. Compose from `Button`: a
   * neutral Cancel and the one primary action (Save).
   */
  footer?: ReactNode;
  /** The close button's words for a screen reader. "Close" by default. */
  closeLabel?: string;
  /** The panel's width in pixels. 520 by default; it never exceeds the screen. */
  width?: number;
  /** The drawer's fields. */
  children?: ReactNode;
}

/**
 * A side sheet from the right edge over a scrim, rendered in place (no
 * portal): the heading and its sentence, a close button, the fields, and a
 * footer with Cancel and Save. For settings with several fields that open
 * from a row; one decision is a `Modal`.
 *
 * While open it holds the keyboard and the page as `Modal` does (BO-987,
 * from BO-982's hold and the same stack of open overlays): focus moves to the
 * panel as it opens, Tab and Shift+Tab stay inside it, Escape calls `onClose`
 * when one is given, the page behind does not scroll, and focus goes back to
 * what had it when the drawer closes.
 */
export function Drawer({
  open,
  onClose,
  title,
  description,
  footer,
  closeLabel = 'Close',
  width = 520,
  className,
  style,
  children,
  ...rest
}: DrawerProps) {
  if (!open) return null;

  return (
    <div className="anser-drawer">
      <div className="anser-drawer__scrim" onClick={onClose} />
      <DrawerPanel
        title={title}
        className={['anser-drawer__panel', className].filter(Boolean).join(' ')}
        style={{ width, ...style }}
        onClose={onClose}
        rest={rest}
      >
        <div className="anser-drawer__head">
          <div className="anser-drawer__words">
            <h2 className="anser-drawer__title">{title}</h2>
            {description != null && <p className="anser-drawer__description">{description}</p>}
          </div>
          <button type="button" className="anser-drawer__close" aria-label={closeLabel} onClick={onClose}>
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
        </div>
        <div className="anser-drawer__body">{children}</div>
        {footer != null && <div className="anser-drawer__footer">{footer}</div>}
      </DrawerPanel>
    </div>
  );
}

interface DrawerPanelProps {
  title: string;
  className: string;
  style: CSSProperties;
  onClose?: () => void;
  rest: Omit<HTMLAttributes<HTMLElement>, 'title' | 'role'>;
  children?: ReactNode;
}

/** The drawer's panel, which holds the keyboard and the page while it is drawn, and only then. */
function DrawerPanel({ title, className, style, onClose, rest, children }: DrawerPanelProps) {
  const panel = useRef<HTMLElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const node = panel.current;
    if (!node) return;
    return holdOverlayWhileShown(node, close);
  }, []);

  return (
    <aside
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className={className}
      style={style}
      tabIndex={-1}
      {...rest}
    >
      {children}
    </aside>
  );
}
