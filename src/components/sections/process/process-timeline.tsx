"use client";

import { m } from "motion/react";
import { fadeInUp, staggerContainer } from "@/components/motion/variants";
import type { ProcessStep } from "@/types/content";

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <m.ol
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer}
      className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
    >
      {steps.map((step) => {
        const ringSize = 56 + step.order * 10;
        return (
          <m.li key={step.id} variants={fadeInUp} className="relative">
            <div
              className="flex items-center justify-center rounded-full border"
              style={{
                width: ringSize,
                height: ringSize,
                borderColor: "var(--maple)",
                borderWidth: 1.5,
              }}
            >
              <span className="font-[family-name:var(--font-display)] text-lg text-sage-deep">
                {step.order}
              </span>
            </div>
            <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl text-charcoal">
              {step.title}
            </h3>
            <p className="mt-2 text-muted-foreground">{step.description}</p>
          </m.li>
        );
      })}
    </m.ol>
  );
}
