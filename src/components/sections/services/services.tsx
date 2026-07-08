import { Section, SectionHeading } from "@/components/layout/section";
import { StaggerList, StaggerItem } from "@/components/motion/stagger-list";
import { services } from "@/content/services";
import { ServiceCard } from "./service-card";

export function Services() {
  return (
    <Section id="servicios" tone="card">
      <SectionHeading
        eyebrow="Servicios"
        title="Seis especialidades, un mismo equipo"
        description="Sin derivar a clínicas externas: el mismo equipo que te diagnostica es el que te trata, de la primera revisión al último control."
      />

      <StaggerList className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <StaggerItem key={service.id}>
            <ServiceCard service={service} />
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
