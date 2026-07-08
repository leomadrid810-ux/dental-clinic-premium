import type { Variants } from "motion/react";

/** Fade + 8px rise — the single scroll-reveal pattern used across the site. */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

/** Container for staggered children — capped stagger, never more than ~80ms. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};
