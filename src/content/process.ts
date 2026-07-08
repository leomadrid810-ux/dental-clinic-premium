import type { ProcessStep } from "@/types/content";

export const processSteps: ProcessStep[] = [
  {
    id: "primera-visita",
    order: 1,
    title: "Primera visita y diagnóstico",
    description:
      "45 minutos: escáner 3D, revisión clínica y una conversación sin prisas sobre qué te preocupa realmente.",
  },
  {
    id: "plan-tratamiento",
    order: 2,
    title: "Plan de tratamiento por escrito",
    description:
      "Recibes un presupuesto cerrado y un calendario de sesiones antes de decidir nada. Sin letra pequeña.",
  },
  {
    id: "tratamiento",
    order: 3,
    title: "Tratamiento",
    description:
      "Ejecutamos el plan acordado, con recordatorios por WhatsApp y margen para resolver dudas entre citas.",
  },
  {
    id: "seguimiento",
    order: 4,
    title: "Seguimiento",
    description:
      "Revisiones programadas y contacto directo con tu higienista habitual, no con una centralita distinta cada vez.",
  },
];
