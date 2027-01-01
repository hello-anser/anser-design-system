import appIcon from '../../assets/logo/anser-app-icon.svg';
import wordmarkLight from '../../assets/logo/anser-wordmark-gradient.svg';
import wordmarkDark from '../../assets/logo/anser-wordmark-white.svg';

/** The supplied files' own proportions (their viewBox), width over height. */
export const WORDMARK_ASPECT = 4214 / 850;
/** Below this width the brand places the app icon, not the wordmark. */
export const WORDMARK_MIN_WIDTH = 84;

export interface WordmarkProps {
  /**
   * `wordmark` places the supplied wordmark file, or the app icon when it
   * would be narrower than 84px. `icon` always places the app icon. `lockup` is the
   * June name for the wordmark and renders exactly the same: the brand puts
   * no words and no second device inside the lockup.
   */
  variant?: 'wordmark' | 'icon' | 'lockup';
  /** Pixel height of the logo. Its width follows the file's proportions. */
  size?: number;
  /**
   * @deprecated Ignored since BO-411: the brand puts no words inside the
   * lockup, so nothing renders it. Still accepted so a June call site
   * compiles; removed in the release that removes the `--anser-*` aliases.
   */
  sub?: string;
  className?: string;
}

/**
 * The Anser logo. Places the supplied SVG files (brand guidelines v1.0) and
 * never retypes the name: the gradient wordmark on light, the white one on
 * dark, and the app icon instead of the wordmark below 84px wide. Never
 * recolour, stretch or redraw it, add a full stop, or put anything inside
 * its clear space.
 */
export function Wordmark({ variant = 'wordmark', size = 28, className }: WordmarkProps) {
  const useIcon = variant === 'icon' || size * WORDMARK_ASPECT < WORDMARK_MIN_WIDTH;
  const [light, dark, aspect] = useIcon
    ? [appIcon, appIcon, 1]
    : [wordmarkLight, wordmarkDark, WORDMARK_ASPECT];
  const width = Math.round(size * aspect * 10) / 10;
  const src = (base64: string) => `data:image/svg+xml;base64,${base64}`;

  return (
    <span
      className={['anser-wordmark', useIcon && 'anser-wordmark--icon', className].filter(Boolean).join(' ')}
      role="img"
      aria-label="Anser"
    >
      <img className="anser-wordmark__on-light" src={src(light)} alt="" width={width} height={size} />
      <img className="anser-wordmark__on-dark" src={src(dark)} alt="" width={width} height={size} />
    </span>
  );
}
