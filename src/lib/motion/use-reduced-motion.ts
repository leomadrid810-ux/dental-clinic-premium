"use client";

import { useReducedMotion as useMotionReducedMotion } from "motion/react";

/**
 * SSR-safe wrapper around motion's `useReducedMotion`. Most animations
 * should rely on the global `MotionConfig reducedMotion="user"` provider
 * instead — reach for this hook only when reduced motion needs to change
 * non-animation logic (e.g. skipping a parallax scroll calculation).
 */
export function useReducedMotion(): boolean {
  return useMotionReducedMotion() ?? false;
}
