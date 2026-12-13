import type { HTMLAttributes } from 'react';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** The person's initials, worked out by the caller ("SD" for Sean Doyle). */
  initials: string;
  /** The circle's width and height in pixels. 36 by default, the AdminTeam board's. */
  size?: number;
}

/**
 * A person's initials in a circle on the sunken surface, as the AdminTeam
 * board draws each member: 36px, the letters at 13px and 600 in the words
 * colour. Decorative, so hidden from a screen reader; the name beside it
 * speaks.
 */
export function Avatar({ initials, size = 36, className, style, ...rest }: AvatarProps) {
  return (
    <span
      className={['anser-avatar', className].filter(Boolean).join(' ')}
      style={size === 36 ? style : { width: size, height: size, ...style }}
      aria-hidden="true"
      {...rest}
    >
      {initials}
    </span>
  );
}
