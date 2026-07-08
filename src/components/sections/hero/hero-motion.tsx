"use client";

import { m, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { staggerContainer, fadeInUp } from "@/components/motion/variants";

const RING_RADII = [40, 80, 120, 160, 200];
const RING_COLORS = [
  "var(--sage-deep)",
  "var(--maple)",
  "var(--brass)",
  "var(--sage-light)",
  "var(--maple)",
];

/**
 * The hero's single orchestrated moment: the "Anillos de Arce" motif draws
 * itself in on load, then drifts slightly slower than scroll (light
 * parallax) as the visitor moves past the hero — the one place on the site
 * where parallax earns its keep.
 */
export function HeroRings({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const size = 440;
  const center = size / 2;

  return (
    <div ref={ref} className={className}>
      <m.svg
        viewBox={`0 0 ${size} ${size}`}
        style={{ y }}
        className="h-full w-full"
        aria-hidden="true"
      >
        {RING_RADII.map((r, i) => (
          <m.circle
            key={r}
            cx={center}
            cy={center}
            r={r}
            fill="none"
            stroke={RING_COLORS[i % RING_COLORS.length]}
            strokeWidth={1.5}
            opacity={0.85 - i * 0.12}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </m.svg>
    </div>
  );
}

/** Staggered entrance for the hero copy block — animates once on mount. */
export function HeroTextReveal({ children }: { children: ReactNode }) {
  return (
    <m.div initial="hidden" animate="visible" variants={staggerContainer}>
      {children}
    </m.div>
  );
}

export function HeroRevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div className={className} variants={fadeInUp}>
      {children}
    </m.div>
  );
}
