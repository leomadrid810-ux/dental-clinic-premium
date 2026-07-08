export interface SiteConfig {
  brandName: string;
  legalDisclaimer: string;
  clinicName: string;
  doctorName: string;
  city: string;
  region: string;
  country: string;
  streetAddress: string;
  postalCode: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappNumber: string;
  email: string;
  foundingYear: number;
  mapEmbedUrl: string;
  mapQuery: string;
  latitude: number;
  longitude: number;
  instagramUrl?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  summary: string;
}

export interface TechnologyItem {
  id: string;
  title: string;
  description: string;
  patientBenefit: string;
  icon: string;
}

export interface ProcessStep {
  id: string;
  order: number;
  title: string;
  description: string;
}

export interface DoctorTimelineEntry {
  year: number;
  label: string;
}

export interface DoctorContent {
  name: string;
  role: string;
  credentials: string[];
  bio: string[];
  philosophy: string;
  timeline: DoctorTimelineEntry[];
  photo: {
    src: string;
    alt: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  patientSince: number;
  quote: string;
  treatment: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "interior" | "equipment" | "team";
}

export interface ImageCredit {
  src: string;
  author: string;
  source: string;
  license: string;
}
