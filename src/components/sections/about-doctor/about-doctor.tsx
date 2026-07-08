import { Section } from "@/components/layout/section";
import { RingsMotif } from "@/components/brand/rings-motif";
import { DoctorPortraitIllustration } from "@/components/brand/illustrations";
import { FadeIn } from "@/components/motion/fade-in";
import { doctor } from "@/content/doctor";

export function AboutDoctor() {
  return (
    <Section id="doctor">
      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[380px_minmax(0,1fr)]">
        <FadeIn>
          <div className="mx-auto max-w-xs lg:mx-0">
            <DoctorPortraitIllustration className="w-full" />
          </div>
        </FadeIn>

        <div>
          <FadeIn>
            <p className="font-sans text-sm font-medium tracking-[0.14em] text-sage-deep uppercase">
              Conoce al doctor
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-charcoal sm:text-4xl">
              {doctor.name}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{doctor.role}</p>
          </FadeIn>

          <FadeIn delay={0.08} className="mt-6 space-y-4">
            {doctor.bio.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-relaxed text-pretty text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </FadeIn>

          <FadeIn delay={0.14}>
            <blockquote className="mt-8 border-l-2 border-maple pl-6 font-[family-name:var(--font-display)] text-xl text-charcoal italic">
              “{doctor.philosophy}”
            </blockquote>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-10">
            <h3 className="text-sm font-medium tracking-wide text-charcoal uppercase">
              Formación
            </h3>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {doctor.credentials.map((credential) => (
                <li key={credential} className="text-base">
                  {credential}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.26} className="mt-12">
            <h3 className="text-sm font-medium tracking-wide text-charcoal uppercase">
              Dos generaciones
            </h3>
            <ol className="mt-5 space-y-5 border-l border-border pl-6">
              {doctor.timeline.map((entry) => (
                <li key={entry.year} className="relative">
                  <RingsMotif
                    radii={[8]}
                    size={16}
                    strokeWidth={2}
                    className="absolute top-1 -left-[29px]"
                  />
                  <p className="font-[family-name:var(--font-display)] text-lg text-charcoal">
                    {entry.year}
                  </p>
                  <p className="text-muted-foreground">{entry.label}</p>
                </li>
              ))}
            </ol>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}
