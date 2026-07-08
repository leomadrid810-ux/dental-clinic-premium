import type { BeforeAfterCase } from "@/types/content";

/**
 * Rendered as art-directed schematic diagrams (SVG), never raw clinical
 * photography — decision from the design review to avoid the tonal clash
 * between clinical close-ups and the editorial visual language of the site.
 */
export const beforeAfterCases: BeforeAfterCase[] = [
  {
    id: "ortodoncia-invisible",
    title: "Ortodoncia invisible",
    summary:
      "Realineación completa de la arcada en 14 meses, con revisiones cada 8 semanas y sin un solo bracket a la vista.",
  },
  {
    id: "carillas-ceramica",
    title: "Carillas de cerámica",
    summary:
      "Armonización de forma y color en seis piezas anteriores, en tres sesiones, conservando el máximo de esmalte natural.",
  },
  {
    id: "implante-unitario",
    title: "Implantología guiada",
    summary:
      "Recuperación de la función masticatoria en un primer molar, de la extracción a la corona definitiva en cuatro meses.",
  },
];
