import type { ReactNode } from 'react';

/**
 * What `Button` and `ButtonLink` share (BO-925): the one class list a
 * press draws for its props, and the two refusals. Kept in one place so a
 * link drawn as a button can never wear different classes from the button
 * it looks like. Internal: not exported from the package.
 */
export type ButtonVariant = 'primary' | 'ink' | 'neutral' | 'ghost' | 'danger' | 'danger-solid';
export type ButtonSize = 'sm' | 'md';

export const hasWords = (node: ReactNode): boolean => {
  if (node == null || typeof node === 'boolean') return false;
  if (typeof node === 'string') return node.trim() !== '';
  if (Array.isArray(node)) return node.some(hasWords);
  return true;
};

/**
 * The classes for a press, after refusing the two shapes that would ship
 * with no words for a screen reader. `name` is the component's name, for
 * the error; `noun` is what it is called in the error ("button", "link").
 */
export function buttonClasses(
  name: string,
  noun: string,
  props: {
    variant: ButtonVariant;
    size: ButtonSize;
    icon: ReactNode;
    block: boolean;
    className: string | undefined;
    children: ReactNode;
    label: unknown;
    labelledBy: unknown;
  }
): string {
  const { variant, size, icon, block, className, children, label, labelledBy } = props;
  const iconOnly = icon != null && !hasWords(children);
  const named =
    (typeof label === 'string' && label.trim() !== '') ||
    (typeof labelledBy === 'string' && labelledBy.trim() !== '');
  if (iconOnly && !named) {
    throw new Error(`${name}: an icon-only ${noun} needs an aria-label that says what it does.`);
  }
  if (variant === 'danger-solid' && !hasWords(children)) {
    throw new Error(`${name}: a danger-solid ${noun} needs words, such as "Yes, delete it".`);
  }
  return [
    'anser-btn',
    `anser-btn--${variant}`,
    `anser-btn--${size}`,
    iconOnly ? 'anser-btn--icon-only' : undefined,
    block ? 'anser-btn--block' : undefined,
    className,
  ]
    .filter(Boolean)
    .join(' ');
}
