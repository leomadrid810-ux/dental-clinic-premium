"use client";

import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Single point of truth for motion behaviour across the site:
 * - `domAnimation` keeps the Framer/Motion feature bundle small (no gestures/layout code paid for unless used).
 * - `reducedMotion="user"` makes every `motion.*` element in the tree honour
 *   the OS-level `prefers-reduced-motion` setting automatically, so
 *   individual sections never have to check it themselves.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
