"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { fadeInUp } from "./variants";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Generic scroll-reveal wrapper: fade + 8px rise, once per element. */
export function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeInUp}
      custom={delay}
    >
      {children}
    </m.div>
  );
}
