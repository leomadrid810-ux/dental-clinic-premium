"use client";

import { MessageCircle } from "lucide-react";
import { m, useScroll, useTransform } from "motion/react";
import { siteConfig } from "@/content/site-config";

export function WhatsappButton() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 240], [0, 1]);
  const scale = useTransform(scrollY, [0, 240], [0.8, 1]);

  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hola, me gustaría pedir información sobre una cita en Clínica Dental Arce.",
  )}`;

  return (
    <m.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      style={{ opacity, scale }}
      className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-sage-deep text-cream shadow-[0_8px_24px_rgba(38,36,32,0.25)] transition-colors hover:bg-sage-deep/90 sm:right-8 sm:bottom-8"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </m.a>
  );
}
