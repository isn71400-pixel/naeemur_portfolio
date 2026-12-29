interface BrandMarkProps {
  /** Square display size in pixels (scales crisply from 16px to 96px+) */
  size?: number;
  className?: string;
  /** Optional variant: full architectural tile or transparent inline mark */
  variant?: 'tile' | 'minimal';
}

/**
 * Custom architectural geometric "N" monogram for Naeemur Rahman Naeem.
 * Built with interlocking structural verticals in Cloud White (#F4F7F5) and a
 * razor-angled Electric Lime (#B6F23A) diagonal beam inside a Graphite Black
 * (#101820) chamfered square.
 */
export function BrandMark({ size = 32, className = '', variant = 'tile' }: BrandMarkProps) {
  if (variant === 'minimal') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`brand-mark shrink-0 ${className}`}
        aria-hidden="true"
      >
        <path d="M12 52V12H23V52H12Z" fill="currentColor" />
        <path d="M41 52V12H52V52H41Z" fill="currentColor" />
        <path d="M20 12L46 52H34L8 12H20Z" fill="#B6F23A" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-mark brand-mark-tile shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Chamfered architectural tile in Graphite Black (#101820) */}
      <path
        d="M14 2H50L62 14V50L50 62H14L2 50V14L14 2Z"
        fill="#101820"
        className="brand-mark-bg"
      />
      {/* Subtle architectural rim — boosted optically in Dark Mode */}
      <path
        d="M14.6 3.5H49.4L60.5 14.6V49.4L49.4 60.5H14.6L3.5 49.4V14.6L14.6 3.5Z"
        stroke="#F4F7F5"
        strokeOpacity="0.16"
        strokeWidth="1.25"
        className="brand-mark-rim"
      />

      {/* Left architectural vertical pillar — Cloud White (#F4F7F5) */}
      <path
        d="M15 49V17L24 15V49H15Z"
        fill="#F4F7F5"
        className="brand-mark-pillar"
      />

      {/* Right architectural vertical pillar — Cloud White (#F4F7F5) */}
      <path
        d="M40 49V15H49V47L40 49Z"
        fill="#F4F7F5"
        className="brand-mark-pillar"
      />

      {/* Precision negative-space cut behind the diagonal beam */}
      <path
        d="M21.5 14L44.5 50H36.5L13.5 14H21.5Z"
        fill="#101820"
        className="brand-mark-cut"
      />

      {/* Interlocking diagonal beam — Electric Lime (#B6F23A) */}
      <path
        d="M21 15L43 49H35.4L13.4 15H21Z"
        fill="#B6F23A"
        className="brand-mark-beam"
      />

      {/* Subtle architectural corner index notch */}
      <path
        d="M47 15H49V20L47 18V15Z"
        fill="#B6F23A"
      />
    </svg>
  );
}
