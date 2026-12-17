/**
 * How an open dialog holds the keyboard and the page (BO-982), as small pure
 * functions: `Modal` uses them against the document, and the tests call them
 * with plain values, because neither the design system nor the app runs a DOM
 * in its tests.
 */

/**
 * Where Tab moves focus inside an open dialog.
 *
 * `count` is the number of controls Tab can reach in the dialog, `index` the
 * position of the focused one among them (-1 when focus is on the panel itself
 * or outside the dialog), `shift` whether Shift is held. The answer is the
 * index to focus, -1 to keep focus on the panel (a dialog with nothing to
 * reach), or `null` to let the browser move focus, which it does inside the
 * dialog everywhere but at its two ends.
 */
export function modalTabTarget(count: number, index: number, shift: boolean): number | null {
  if (count <= 0) return -1;
  if (shift) return index <= 0 ? count - 1 : null;
  return index === -1 || index >= count - 1 ? 0 : null;
}

/** Whether a key closes the dialog: Escape, and only when the dialog can be closed. */
export function modalClosesOnEscape(key: string, onClose: (() => void) | undefined): boolean {
  return key === 'Escape' && typeof onClose === 'function';
}

/** The one piece of the page's style a dialog holds: its overflow. */
export interface ModalPageStyle {
  overflow: string;
}

/**
 * The open dialogs, newest last, and the page's scroll they hold between
 * them. The first to open saves the page's overflow and stops it scrolling;
 * the last to close gives it back exactly as it was, in whichever order they
 * close. Only the newest open dialog answers Tab and Escape.
 */
export function createModalStack() {
  const open: object[] = [];
  let saved: string | null = null;
  return {
    /** A dialog opens: it goes on top, and the page stops scrolling if it is the first. */
    push(token: object, page: ModalPageStyle) {
      if (open.length === 0) {
        saved = page.overflow;
        page.overflow = 'hidden';
      }
      open.push(token);
    },
    /** A dialog closes: it comes off, and the page scrolls again as it did if it was the last. */
    remove(token: object, page: ModalPageStyle) {
      const at = open.indexOf(token);
      if (at === -1) return;
      open.splice(at, 1);
      if (open.length === 0) {
        page.overflow = saved ?? '';
        saved = null;
      }
    },
    /** Whether this dialog is the newest open one. */
    isTop(token: object) {
      return open.length > 0 && open[open.length - 1] === token;
    },
    /** How many dialogs are open. */
    get size() {
      return open.length;
    },
  };
}

/** The controls Tab reaches, as the browser counts them. */
export const MODAL_FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, audio[controls], video[controls], [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"])';
