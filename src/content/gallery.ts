import type { GalleryImage } from "@/types/content";

/**
 * `src` values are illustration identifiers consumed by
 * `GalleryIllustration` (SVG), not photo file paths — see design decision
 * to avoid stock/AI photography for spaces and equipment.
 */
export const galleryImages: GalleryImage[] = [
  {
    id: "sala-espera",
    src: "waiting-room",
    alt: "Sala de espera de Clínica Dental Arce, con luz natural y materiales en madera clara",
    category: "interior",
  },
  {
    id: "gabinete-principal",
    src: "treatment-room",
    alt: "Gabinete principal de tratamiento con sillón y escáner intraoral 3D",
    category: "equipment",
  },
  {
    id: "recepcion",
    src: "reception",
    alt: "Recepción de la clínica con mostrador de madera clara y plantas",
    category: "interior",
  },
  {
    id: "sala-esterilizacion",
    src: "sterilization",
    alt: "Sala de esterilización con instrumental clasificado",
    category: "equipment",
  },
  {
    id: "equipo-higienistas",
    src: "team",
    alt: "Espacio de trabajo del equipo de higiene dental",
    category: "team",
  },
  {
    id: "gabinete-infantil",
    src: "kids-room",
    alt: "Gabinete de odontopediatría con ambientación cálida",
    category: "interior",
  },
];
