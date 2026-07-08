import { Section, SectionHeading } from "@/components/layout/section";
import { galleryImages } from "@/content/gallery";
import { GalleryLightbox } from "./gallery-lightbox";

export function Gallery() {
  return (
    <Section id="galeria" tone="card">
      <SectionHeading
        eyebrow="Galería"
        title="Los espacios donde te vamos a atender"
      />
      <div className="mt-14">
        <GalleryLightbox images={galleryImages} />
      </div>
    </Section>
  );
}
