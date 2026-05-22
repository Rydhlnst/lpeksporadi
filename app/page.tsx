import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about-section";
import { BenefitsSection } from "@/components/sections/benefits-section";
import { CatalogPlaceholderSection } from "@/components/sections/catalog-placeholder-section";
import { CtaSection } from "@/components/sections/cta-section";
import { FeaturedCatalogSection } from "@/components/sections/featured-catalog-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MissionSection } from "@/components/sections/mission-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export const metadata: Metadata = {
  title: "PT Exporindo Agro Lestari | Indonesian Agricultural Export Partner",
  description:
    "PT Exporindo Agro Lestari exports selected Indonesian agricultural, marine, and natural-based products with quality control, integrity, and responsible handling.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MissionSection />
      <ServicesSection />
      <CatalogPlaceholderSection />
      <TestimonialsSection />
      <BenefitsSection />
      <FeaturedCatalogSection />
      <CtaSection />
    </>
  );
}

