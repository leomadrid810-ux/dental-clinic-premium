export interface DentistJsonLd {
  "@context": "https://schema.org";
  "@type": "Dentist";
  name: string;
  image: string;
  description: string;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    "@type": "GeoCoordinates";
    latitude: number;
    longitude: number;
  };
  telephone: string;
  email: string;
  founder: {
    "@type": "Person";
    name: string;
  };
  employee: {
    "@type": "Person";
    name: string;
    jobTitle: string;
  };
  medicalSpecialty: string;
  openingHours: string[];
}
