import type { DoctorContent } from "@/types/content";

export const doctor: DoctorContent = {
  name: "Dr. Javier Arce",
  role: "Odontólogo director · Colegiado nº 5023 (Ilustre Colegio de Zaragoza)",
  credentials: [
    "Licenciado en Odontología, Universidad de Zaragoza",
    "Máster en Ortodoncia Invisible, Universidad Europea",
    "Formación en Implantología Guiada, SEPA",
  ],
  bio: [
    "Javier creció literalmente entre la sala de espera y el gabinete: su padre, el Dr. Manuel Arce, abrió esta consulta en 1994, en el mismo edificio del Paseo de la Independencia donde sigue hoy.",
    "En 2015 se incorporó como odontólogo y, desde 2019, dirige la clínica junto a un equipo de cuatro higienistas y una auxiliar que llevan una media de ocho años en la casa — algo poco habitual en el sector.",
  ],
  philosophy:
    "La tecnología debería notarse en el resultado, no en la silla. Por eso invertimos en escáner 3D y cirugía guiada, pero seguimos dando cita el mismo día para una urgencia.",
  timeline: [
    { year: 1994, label: "El Dr. Manuel Arce funda la consulta" },
    { year: 2015, label: "El Dr. Javier Arce se incorpora al equipo" },
    { year: 2019, label: "Javier asume la dirección clínica" },
    { year: 2023, label: "Incorporación de tomografía 3D propia" },
  ],
  photo: {
    src: "doctor-arce-portrait",
    alt: "Retrato ilustrado del Dr. Javier Arce, odontólogo director de Clínica Dental Arce",
  },
};
