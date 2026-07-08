import { Hero } from "@/components/sections/hero/hero";
import { Services } from "@/components/sections/services/services";
import { BeforeAfter } from "@/components/sections/before-after/before-after";
import { Technology } from "@/components/sections/technology/technology";
import { AboutDoctor } from "@/components/sections/about-doctor/about-doctor";
import { Process } from "@/components/sections/process/process";
import { Testimonials } from "@/components/sections/testimonials/testimonials";
import { Faq } from "@/components/sections/faq/faq";
import { Gallery } from "@/components/sections/gallery/gallery";
import { MapSection } from "@/components/sections/map/map-section";
import { ContactSection } from "@/components/sections/contact/contact-section";
import { JsonLd } from "@/components/seo/json-ld";

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      <JsonLd />
      <Hero />
      <Services />
      <BeforeAfter />
      <Technology />
      <AboutDoctor />
      <Process />
      <Testimonials />
      <Faq />
      <Gallery />
      <MapSection />
      <ContactSection />
    </main>
  );
}
