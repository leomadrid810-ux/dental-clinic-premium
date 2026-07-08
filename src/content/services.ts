import type { ServiceItem } from "@/types/content";

export const services: ServiceItem[] = [
  {
    id: "general",
    title: "Odontología general y preventiva",
    description:
      "Revisiones, higienes y diagnóstico por imagen digital de baja dosis. La base de una boca sana, sin sorpresas.",
    icon: "Stethoscope",
  },
  {
    id: "estetica",
    title: "Estética dental",
    description:
      "Carillas de cerámica y blanqueamiento supervisado, diseñados para que la sonrisa siga pareciendo tuya.",
    icon: "Sparkles",
  },
  {
    id: "ortodoncia",
    title: "Ortodoncia invisible",
    description:
      "Alineadores transparentes con seguimiento por escáner 3D, sin moldes de silicona ni brackets metálicos.",
    icon: "AlignCenter",
  },
  {
    id: "implantologia",
    title: "Implantología guiada",
    description:
      "Planificación quirúrgica sobre tomografía 3D: sabemos dónde y cómo antes de tocarte.",
    icon: "Component",
  },
  {
    id: "endodoncia",
    title: "Endodoncia microscópica",
    description:
      "Tratamiento de conducto con microscopio clínico, para salvar la pieza original siempre que sea posible.",
    icon: "Microscope",
  },
  {
    id: "odontopediatria",
    title: "Odontopediatría",
    description:
      "Primeras visitas pensadas para que un niño de cinco años salga de la consulta sin miedo al dentista.",
    icon: "Baby",
  },
];
