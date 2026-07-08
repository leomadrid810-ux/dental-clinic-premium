import { Section, SectionHeading } from "@/components/layout/section";
import { StaggerList, StaggerItem } from "@/components/motion/stagger-list";
import { Icon } from "@/components/brand/icon";
import { technology } from "@/content/technology";

export function Technology() {
  return (
    <Section id="tecnologia">
      <SectionHeading
        eyebrow="Tecnología"
        title="La tecnología no se nota en la silla, se nota en el resultado"
        description="Cuatro inversiones concretas de los últimos años, cada una elegida por lo que cambia para ti, no por el escaparate."
      />

      <StaggerList className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
        {technology.map((item) => (
          <StaggerItem key={item.id} className="flex gap-5">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-md bg-sage-light/40">
              <Icon name={item.icon} className="size-5 text-sage-deep" />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-xl text-charcoal">
                {item.title}
              </h3>
              <p className="mt-2 text-muted-foreground">{item.description}</p>
              <p className="mt-2 text-sm font-medium text-sage-deep">{item.patientBenefit}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
