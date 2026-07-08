"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { fadeInUp, staggerContainer } from "./variants";

interface StaggerListProps {
  children: ReactNode;
  className?: string;
}

/** Wraps a group of children (e.g. a card grid) with a capped stagger reveal. */
export function StaggerList({ children, className }: StaggerListProps) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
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
