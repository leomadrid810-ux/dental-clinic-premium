import { Section, SectionHeading } from "@/components/layout/section";
import { StaggerList, StaggerItem } from "@/components/motion/stagger-list";
import { BeforeAfterDiagram } from "@/components/brand/illustrations";
import { beforeAfterCases } from "@/content/before-after";

export function BeforeAfter() {
  return (
    <Section id="antes-despues" tone="card">
      <SectionHeading
        eyebrow="Antes y después"
        title="Casos reales, explicados sin fotografía clínica"
        description="Preferimos un esquema claro del cambio a una foto de boca abierta. Cada caso se explica en tu primera visita con tu propio escáner 3D, no con el de otra persona."
      />

      <StaggerList className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {beforeAfterCases.map((item) => (
          <StaggerItem key={item.id}>
            <article className="h-full rounded-lg border border-border bg-card p-8 shadow-[0_1px_2px_rgba(38,36,32,0.08)]">
              <BeforeAfterDiagram
                className="w-full"
                label={`Esquema antes y después: ${item.title}`}
              />
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl text-charcoal">
                {item.title}
              </h3>
              <p className="mt-2 text-muted-foreground">{item.summary}</p>
            </article>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
