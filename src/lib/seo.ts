import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import { doctor } from "@/content/doctor";
import { SITE_URL } from "@/lib/constants";
import type { DentistJsonLd } from "@/types/seo";

const description =
  "Clínica Dental Arce — dos generaciones de odontología familiar en Zaragoza. Odontología general, ortodoncia invisible, implantología guiada y estética dental. Proyecto de demostración de diseño web.";

export function buildBaseMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${siteConfig.brandName} — Odontología familiar en Zaragoza`,
      template: `%s · ${siteConfig.brandName}`,
    },
    description,
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: SITE_URL,
      siteName: siteConfig.brandName,
      title: `${siteConfig.brandName} — Odontología familiar en Zaragoza`,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${siteConfig.brandName} — Odontología familiar en Zaragoza`,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export function buildJsonLd(): DentistJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: siteConfig.clinicName,
    image: `${SITE_URL}/opengraph-image`,
    description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.region,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.latitude,
      longitude: siteConfig.longitude,
    },
    telephone: siteConfig.phoneE164,
    email: siteConfig.email,
    founder: {
      "@type": "Person",
      name: "Dr. Manuel Arce",
    },
    employee: {
      "@type": "Person",
      name: doctor.name,
      jobTitle: "Odontólogo director",
    },
    medicalSpecialty: "Dentistry",
    openingHours: ["Mo-Fr 09:00-14:00", "Mo-Fr 16:00-20:00"],
  };
}
