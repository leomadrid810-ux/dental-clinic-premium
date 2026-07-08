import { MessageCircle } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/section";
import { siteConfig } from "@/content/site-config";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hola, me gustaría pedir información sobre una cita en Clínica Dental Arce.",
  )}`;

  return (
    <Section id="contacto" tone="card">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Pide cita o resuelve tu duda"
            description="Rellena el formulario y te confirmamos hueco en menos de 24 horas laborables, o escríbenos directamente por WhatsApp."
          />
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-border bg-card px-5 py-3 font-medium text-charcoal transition-colors hover:border-sage-deep hover:text-sage-deep"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Escribir por WhatsApp
          </a>
        </div>

        <div className="rounded-lg border border-border bg-card p-8">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
