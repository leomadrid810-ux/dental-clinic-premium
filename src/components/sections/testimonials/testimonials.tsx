import { Section, SectionHeading } from "@/components/layout/section";
import { testimonials } from "@/content/testimonials";
import { TestimonialsCarousel } from "./testimonials-carousel";

export function Testimonials() {
  return (
    <Section id="opiniones" tone="card">
      <SectionHeading
        eyebrow="Opiniones"
        title="4,9/5 sobre 380 opiniones en Google"
        description="Una muestra real de pacientes con distintos tratamientos y distintos años de antigüedad en la clínica."
      />
      <TestimonialsCarousel testimonials={testimonials} />
    </Section>
  );
}
