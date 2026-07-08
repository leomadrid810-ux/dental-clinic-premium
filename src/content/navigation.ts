import type { NavItem } from "@/types/content";

export const mainNav: NavItem[] = [
  { label: "Servicios", href: "#servicios" },
  { label: "Antes y después", href: "#antes-despues" },
  { label: "Tecnología", href: "#tecnologia" },
  { label: "El doctor", href: "#doctor" },
  { label: "Proceso", href: "#proceso" },
  { label: "Opiniones", href: "#opiniones" },
  { label: "Preguntas", href: "#preguntas" },
];

export const footerNav: NavItem[] = [
  ...mainNav,
  { label: "Galería", href: "#galeria" },
  { label: "Cómo llegar", href: "#como-llegar" },
  { label: "Contacto", href: "#contacto" },
  { label: "Aviso legal", href: "/aviso-legal" },
];
