import { MapPin, Clock, Phone } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/section";
import { siteConfig } from "@/content/site-config";
import MapEmbed from "./map-lazy";

export function MapSection() {
  return (
    <Section id="como-llegar">
      <SectionHeading eyebrow="Cómo llegar" title="En pleno centro de Zaragoza" />

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[320px_minmax(0,1fr)]">
        <dl className="space-y-6">
          <div className="flex gap-4">
            <MapPin className="size-5 shrink-0 text-sage-deep" aria-hidden="true" />
            <div>
              <dt className="font-medium text-charcoal">Dirección</dt>
              <dd className="text-muted-foreground">
                {siteConfig.streetAddress}, {siteConfig.postalCode} {siteConfig.city}
              </dd>
            </div>
          </div>
          <div className="flex gap-4">
            <Clock className="size-5 shrink-0 text-sage-deep" aria-hidden="true" />
            <div>
              <dt className="font-medium text-charcoal">Horario</dt>
              <dd className="text-muted-foreground">Lunes a viernes, 9:00–14:00 y 16:00–20:00</dd>
            </div>
          </div>
          <div className="flex gap-4">
            <Phone className="size-5 shrink-0 text-sage-deep" aria-hidden="true" />
            <div>
              <dt className="font-medium text-charcoal">Teléfono</dt>
              <dd className="text-muted-foreground">
                <a href={`tel:${siteConfig.phoneE164}`} className="hover:text-sage-deep">
                  {siteConfig.phoneDisplay}
                </a>
              </dd>
            </div>
          </div>
        </dl>

        <MapEmbed />
      </div>
    </Section>
  );
}
