import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { legalContent } from "@/content/legal";

export const metadata: Metadata = {
  title: legalContent.title,
};

export default function AvisoLegalPage() {
  return (
    <main id="main-content" className="flex-1">
      <Section>
        <div className="mx-auto max-w-2xl">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-medium text-charcoal sm:text-4xl">
            {legalContent.title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground">
            {legalContent.intro}
          </p>
          <div className="mt-10 space-y-8">
            {legalContent.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-[family-name:var(--font-display)] text-xl text-charcoal">
                  {section.heading}
                </h2>
                <p className="mt-2 text-muted-foreground">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
