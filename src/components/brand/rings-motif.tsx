interface RingsMotifProps {
  /** Radii in px, smallest to largest — count carries meaning where used as a step marker. */
  radii?: number[];
  size?: number;
  className?: string;
  strokeWidth?: number;
}

/**
 * "Anillos de Arce" — the site's signature motif: concentric growth rings,
 * a literal reading of the Arce (maple) surname. Used structurally as
 * section dividers, process-step markers and the doctor timeline, never as
 * loose decoration. Static server-safe SVG — the hero owns the animated
 * variant (see hero-motion.tsx).
 */
export function RingsMotif({
  radii = [18, 34, 50, 66],
  size = 140,
  className,
  strokeWidth = 1.5,
}: RingsMotifProps) {
  const center = size / 2;
  const colors = ["var(--sage-deep)", "var(--maple)", "var(--brass)", "var(--sage-light)"];

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {radii.map((r, i) => (
        <circle
          key={r}
          cx={center}
          cy={center}
          r={r}
          fill="none"
          stroke={colors[i % colors.length]}
          strokeWidth={strokeWidth}
          opacity={0.9 - i * 0.16}
        />
      ))}
    </svg>
  );
}

/** Thin arc used between sections instead of a generic straight hairline. */
export function RingDivider({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 24"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      <path
        d="M0 20 Q 200 -12 400 20"
        fill="none"
        stroke="var(--maple)"
        strokeWidth={1.5}
        opacity={0.6}
      />
    </svg>
  );
}
