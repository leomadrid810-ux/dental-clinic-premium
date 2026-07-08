import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Escribe tu nombre completo.")
    .max(80, "El nombre es demasiado largo."),
  email: z.string().trim().email("Escribe un email válido."),
  phone: z
    .string()
    .trim()
    .min(9, "Escribe un teléfono válido.")
    .max(20, "El teléfono es demasiado largo."),
  service: z.string().trim().min(1, "Selecciona un tratamiento."),
  message: z
    .string()
    .trim()
    .min(10, "Cuéntanos brevemente qué necesitas (mínimo 10 caracteres).")
    .max(1000, "El mensaje es demasiado largo."),
});

export type ContactSchema = z.infer<typeof contactSchema>;
