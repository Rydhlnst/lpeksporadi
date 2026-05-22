import type { Metadata } from "next";
import { CatalogGridSection } from "@/components/sections/catalog-grid-section";
import { CatalogMarketplaceSection } from "@/components/sections/catalog-marketplace-section";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Product Catalog | PT Exporindo Agro Lestari",
  description:
    "Explore selected Indonesian export products from PT Exporindo Agro Lestari with quality, consistency, and reliable supply support for global buyers.",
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
              title="Export Product Catalog"
              description="Explore selected export products sourced from Indonesia and prepared to support international market needs with quality, consistency, and reliability."
            />
            <a href="#product-list" className="lp-btn-freight-primary inline-flex h-11 items-center justify-center px-6 text-sm font-medium tracking-wide">
              Details
            </a>
          </div>
        </Container>
      </section>

      <CatalogGridSection />
      <CatalogMarketplaceSection />
    </>
  );
}

