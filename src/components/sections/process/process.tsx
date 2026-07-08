import { Section, SectionHeading } from "@/components/layout/section";
import { processSteps } from "@/content/process";
import { ProcessTimeline } from "./process-timeline";

export function Process() {
  return (
    <Section id="proceso">
      <SectionHeading
        eyebrow="Proceso de atención"
        title="Cuatro pasos, sin sorpresas por el camino"
        description="El anillo crece con cada paso — como los anillos de un arce: cuanto más avanzas, más consolidado está el tratamiento."
      />
      <ProcessTimeline steps={processSteps} />
    </Section>
  );
}
