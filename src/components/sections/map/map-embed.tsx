"use client";

import { siteConfig } from "@/content/site-config";

export function MapEmbed() {
  return (
    <iframe
      src={siteConfig.mapEmbedUrl}
      title={`Mapa de ubicación de ${siteConfig.clinicName} en ${siteConfig.city}`}
      className="h-[420px] w-full rounded-lg border border-border"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );
}

export default MapEmbed;
