import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export interface DefinitionProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** What the value is, in the secondary colour: a "Number", an "Extra minutes". */
  label: ReactNode;
  /** The value, in the ink: words, a link, a `Badge`, any node. */
  children?: ReactNode;
  /** The value in tabular figures: a phone number, a time, a price. */
  tabular?: boolean;
}

/**
 * One pair of a `DefinitionList` (BO-963): its label, a `dt` in the
 * secondary colour, and its value, a `dd` in the ink. The two are the list's
 * own grid items, so every label lines up in one column whatever its words.
 * Every other attribute (a class, a `data-…`) goes on the value.
 */
export function Definition({ label, tabular, className, children, ...rest }: DefinitionProps) {
  return (
    <>
      <dt className="anser-definition__label">{label}</dt>
      <dd
        className={['anser-definition__value', tabular && 'anser-definition__value--tabular', className]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {children}
      </dd>
    </>
  );
}

interface DefinitionListBase extends HTMLAttributes<HTMLDListElement> {
  /**
   * The text size: `15` (the default) draws label and value at 14.5px; `13`
   * both at 13px; `17` the value at 16px and its label at 14.5px, as the Calls
   * board draws a call's facts.
   */
  size?: 13 | 15 | 17;
  /** The space between pairs: `10` (the default) or `8`. */
  rowGap?: 8 | 10;
  /** The space between a label and its value: `16` (the default) or `12`. */
  columnGap?: 12 | 16;
  /** The pairs, each a `Definition`. */
  children?: ReactNode;
}

/** A list whose label column is as wide as its longest label, or as wide as the screen says. */
export interface DefinitionListLabelFitProps extends DefinitionListBase {
  /** `label` (the default): the labels take their column, the values the rest. */
  fit?: 'label';
  /**
   * The label column's width: a number of pixels or any CSS length. Left
   * out, it is as wide as the longest label.
   */
  labelWidth?: number | string;
}

/** The value-first form: the values take their column at the right, the labels the rest. */
export interface DefinitionListValueFitProps extends DefinitionListBase {
  fit: 'value';
  labelWidth?: never;
}

export type DefinitionListProps = DefinitionListLabelFitProps | DefinitionListValueFitProps;

/**
 * A definition list (BO-963), as the boards draw a screen's facts: a `dl`
 * of `Definition`s on a two-column grid, each label in the secondary colour
 * and its value in the ink. The label column is as wide as its longest
 * label (`auto 1fr`) unless `labelWidth` fixes it (`120px 1fr`);
 * `fit="value"` is the value-first form (`1fr auto`), the values in a column
 * at the right. 14.5px by default, 13 or 17 on request, pairs 10px apart
 * (8 on request) and 16px between a label and its value (12 on request).
 * Every colour is a token; every other attribute goes on the list.
 */
export function DefinitionList({
  size = 15,
  rowGap = 10,
  columnGap = 16,
  fit = 'label',
  labelWidth,
  className,
  style,
  children,
  ...rest
}: DefinitionListProps) {
  const classes = [
    'anser-definition-list',
    size !== 15 && `anser-definition-list--size-${size}`,
    rowGap !== 10 && `anser-definition-list--rows-${rowGap}`,
    columnGap !== 16 && `anser-definition-list--columns-${columnGap}`,
    fit === 'value' && 'anser-definition-list--fit-value',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const fixed: CSSProperties | undefined =
    fit === 'label' && labelWidth !== undefined
      ? {
          gridTemplateColumns: `${typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth} minmax(0, 1fr)`,
          ...style,
        }
      : style;
  return (
    <dl className={classes} style={fixed} {...rest}>
      {children}
    </dl>
  );
}
