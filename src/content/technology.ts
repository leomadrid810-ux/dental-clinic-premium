import type { TechnologyItem } from "@/types/content";

export const technology: TechnologyItem[] = [
  {
    id: "escaner-3d",
    title: "Escáner intraoral 3D",
    description:
      "Captura digital de la boca en minutos, sin moldes de silicona.",
    patientBenefit: "Para ti: cero arcadas, cero espera del laboratorio.",
    icon: "Scan",
  },
  {
    id: "cbct",
    title: "Tomografía 3D (CBCT) de baja dosis",
    description:
      "Imagen tridimensional de mandíbula y raíces con hasta un 75% menos de radiación que un TAC convencional.",
    patientBenefit: "Para ti: un diagnóstico exacto, con la mínima exposición posible.",
    icon: "ScanLine",
  },
  {
    id: "anestesia-computerizada",
    title: "Anestesia computerizada",
    description:
      "Dosificación asistida por microprocesador que regula la presión de inyección.",
    patientBenefit: "Para ti: anestesia prácticamente indolora, incluso en niños.",
    icon: "Syringe",
  },
  {
    id: "laser-diodo",
    title: "Láser de diodo",
    description:
      "Cirugía de tejidos blandos sin bisturí ni sutura en la mayoría de los casos.",
    patientBenefit: "Para ti: menos inflamación y una recuperación más rápida.",
    icon: "Zap",
  },
];
