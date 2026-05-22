import type { Metadata } from "next";
import { CatalogGridSection } from "@/components/sections/catalog-grid-section";
import { CatalogMarketplaceSection } from "@/components/sections/catalog-marketplace-section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { getWhatsappHref } from "@/constants/site";

export const metadata: Metadata = {
  title: "Our Export Catalog | FMCG, Agriculture, Seafood from Indonesia",
  description:
    "Explore PT  Exporindo Agro Lestari's export catalog featuring Indonesian agricultural, FMCG, and seafood products ready for international distribution.",
};

export default function CatalogPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden lp-surface-light py-14 md:py-20">
        <div className="pointer-events-none absolute left-0 top-14 h-16 w-3 bg-accent/82" />
        <div className="pointer-events-none absolute right-0 top-10 h-3 w-40 -rotate-8 bg-secondary/82" />
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Catalog"
              title="Our Export Product Catalog"
              description="Discover a curated selection of Indonesian export products designed for international buyers seeking quality, consistency, and trusted supply."
            />
            <a
              href={getWhatsappHref(
                "Hello, I want to request product details and pricing from PT  Exporindo Agro Lestari."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn-freight-primary inline-flex h-11 items-center justify-center px-6 text-sm font-medium tracking-wide"
            >
              Request Product Details
            </a>
          </div>
        </Container>
      </section>

      <CatalogGridSection />
      <CatalogMarketplaceSection />
    </>
  );
}

