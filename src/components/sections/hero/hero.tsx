import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero } from "@/content/hero";
import { HeroRings, HeroTextReveal, HeroRevealItem } from "./hero-motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-24 sm:py-28 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16 lg:py-36">
        <HeroTextReveal>
          <HeroRevealItem>
            <p className="font-sans text-sm font-medium tracking-[0.14em] text-sage-deep uppercase">
              {hero.eyebrow}
            </p>
          </HeroRevealItem>

          <HeroRevealItem className="mt-6">
            <h1 className="max-w-2xl font-[family-name:var(--font-display)] text-4xl leading-[1.08] font-medium tracking-tight text-balance text-charcoal sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
          </HeroRevealItem>

          <HeroRevealItem className="mt-6">
            <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              {hero.subheadline}
            </p>
          </HeroRevealItem>

          <HeroRevealItem className="mt-10 flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              nativeButton={false}
              className="h-12 rounded-md px-6 text-base"
              render={<Link href={hero.primaryCta.href} />}
            >
              {hero.primaryCta.label}
              <ArrowRight aria-hidden="true" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-12 rounded-md px-6 text-base"
              render={<Link href={hero.secondaryCta.href} />}
            >
              {hero.secondaryCta.label}
            </Button>
          </HeroRevealItem>

          <HeroRevealItem className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {hero.trustIndicators.map((indicator) => (
              <div key={indicator.label}>
                <p className="font-[family-name:var(--font-display)] text-2xl font-medium text-charcoal sm:text-3xl">
                  {indicator.value}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{indicator.label}</p>
              </div>
            ))}
          </HeroRevealItem>
        </HeroTextReveal>

        <HeroRings className="pointer-events-none mx-auto aspect-square w-full max-w-[420px] lg:mx-0" />
      </div>
    </section>
  );
}
