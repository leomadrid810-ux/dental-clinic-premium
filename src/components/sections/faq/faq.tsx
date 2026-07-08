import { Section, SectionHeading } from "@/components/layout/section";
import { faqItems } from "@/content/faq";
import { FaqAccordion } from "./faq-accordion";

export function Faq() {
  return (
    <Section id="preguntas">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Antes de escribirnos, quizá ya está aquí"
        />
        <FaqAccordion items={faqItems} />
      </div>
    </Section>
  );
}
