import { Icon } from "@/components/brand/icon";
import type { ServiceItem } from "@/types/content";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="group h-full rounded-lg border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(38,36,32,0.1)]">
      <div className="flex size-11 items-center justify-center rounded-md bg-sage-deep/10">
        <Icon name={service.icon} className="size-5 text-sage-deep" />
      </div>
      <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl text-charcoal">
        {service.title}
      </h3>
      <p className="mt-2 text-muted-foreground">{service.description}</p>
    </article>
  );
}
