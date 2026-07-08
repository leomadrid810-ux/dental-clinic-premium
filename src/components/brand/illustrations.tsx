import type { JSX } from "react";

/**
 * Original line-art illustrations, standing in for photography.
 * Decision from design review: stock photos of "patients"/"doctors" and
 * AI-generated portraits both read as fake at a glance; a consistent
 * illustrated system in the brand palette reads as an intentional choice
 * instead, and sidesteps licensing/authenticity concerns entirely.
 */

export function DoctorPortraitIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label="Retrato ilustrado del Dr. Javier Arce"
    >
      <circle cx="160" cy="160" r="160" fill="var(--sage-light)" opacity="0.35" />
      <circle cx="160" cy="130" r="54" fill="none" stroke="var(--charcoal)" strokeWidth="2.5" />
      <path
        d="M70 280c8-56 46-92 90-92s82 36 90 92"
        fill="none"
        stroke="var(--charcoal)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M112 112c6-22 26-38 48-38s42 16 48 38"
        fill="none"
        stroke="var(--maple)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const galleryScenes: Record<string, (props: { className?: string }) => JSX.Element> = {
  "waiting-room": ({ className }) => (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
      <rect width="400" height="300" fill="var(--cream)" />
      <rect x="30" y="180" width="120" height="60" rx="12" fill="var(--maple)" opacity="0.5" />
      <rect x="170" y="180" width="120" height="60" rx="12" fill="var(--sage-light)" opacity="0.6" />
      <rect x="0" y="240" width="400" height="60" fill="var(--charcoal)" opacity="0.08" />
      <circle cx="340" cy="90" r="40" fill="var(--sage-deep)" opacity="0.15" />
    </svg>
  ),
  "treatment-room": ({ className }) => (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
      <rect width="400" height="300" fill="var(--cream)" />
      <rect x="120" y="120" width="180" height="90" rx="20" fill="var(--sage-light)" opacity="0.45" />
      <circle cx="300" cy="80" r="26" fill="var(--brass)" opacity="0.5" />
      <rect x="60" y="230" width="280" height="16" rx="8" fill="var(--charcoal)" opacity="0.1" />
    </svg>
  ),
  reception: ({ className }) => (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
      <rect width="400" height="300" fill="var(--cream)" />
      <rect x="40" y="160" width="320" height="50" rx="10" fill="var(--maple)" opacity="0.55" />
      <rect x="60" y="90" width="18" height="70" fill="var(--sage-deep)" opacity="0.4" />
      <rect x="100" y="70" width="18" height="90" fill="var(--sage-deep)" opacity="0.3" />
    </svg>
  ),
  sterilization: ({ className }) => (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
      <rect width="400" height="300" fill="var(--cream)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={40 + i * 65}
          y={130}
          width="40"
          height="90"
          rx="8"
          fill="var(--sage-light)"
          opacity={0.4 + i * 0.06}
        />
      ))}
    </svg>
  ),
  team: ({ className }) => (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
      <rect width="400" height="300" fill="var(--cream)" />
      {[90, 200, 310].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy="120" r="30" fill="var(--sage-deep)" opacity={0.25 + i * 0.1} />
          <rect x={cx - 24} y="155" width="48" height="70" rx="14" fill="var(--maple)" opacity={0.3 + i * 0.1} />
        </g>
      ))}
    </svg>
  ),
  "kids-room": ({ className }) => (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true">
      <rect width="400" height="300" fill="var(--cream)" />
      <circle cx="120" cy="150" r="60" fill="var(--brass)" opacity="0.3" />
      <circle cx="280" cy="180" r="45" fill="var(--sage-light)" opacity="0.5" />
      <circle cx="230" cy="90" r="24" fill="var(--maple)" opacity="0.45" />
    </svg>
  ),
};

export function GalleryIllustration({
  scene,
  className,
}: {
  scene: string;
  className?: string;
}) {
  const Scene = (galleryScenes[scene] ?? galleryScenes["waiting-room"])!;
  return <Scene className={className} />;
}

export function BeforeAfterDiagram({
  className,
  label,
}: {
  className?: string;
  label: string;
}) {
  const beforeTeeth = [0, 1, 2, 3, 4, 5].map((i) => ({
    x: 20 + i * 26,
    y: i % 2 === 0 ? 30 : 22,
    rotate: i % 2 === 0 ? -4 : 5,
  }));
  const afterTeeth = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 20 + i * 26, y: 26, rotate: 0 }));

  return (
    <svg viewBox="0 0 380 90" className={className} role="img" aria-label={label}>
      <text x="0" y="12" fontSize="10" fill="var(--muted-foreground)" fontFamily="var(--font-sans)">
        Antes
      </text>
      {beforeTeeth.map((t, i) => (
        <rect
          key={`b-${i}`}
          x={t.x}
          y={t.y}
          width="20"
          height="30"
          rx="6"
          fill="none"
          stroke="var(--charcoal)"
          strokeWidth="1.5"
          opacity="0.55"
          transform={`rotate(${t.rotate} ${t.x + 10} ${t.y + 15})`}
        />
      ))}
      <text x="0" y="72" fontSize="10" fill="var(--muted-foreground)" fontFamily="var(--font-sans)">
        Después
      </text>
      {afterTeeth.map((t, i) => (
        <rect
          key={`a-${i}`}
          x={t.x}
          y={t.y + 40}
          width="20"
          height="30"
          rx="6"
          fill="none"
          stroke="var(--sage-deep)"
          strokeWidth="1.75"
        />
      ))}
    </svg>
  );
}
