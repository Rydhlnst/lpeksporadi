import { ProductCard } from "@/components/cards/product-card";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { catalogItems } from "@/constants/catalog";
import { getWhatsappHref } from "@/constants/site";

export function FeaturedCatalogSection() {
  const featuredItems = catalogItems.slice(0, 3);

  return (
    <section className="relative isolate overflow-hidden lp-surface-soft py-16 md:py-20">
      <div className="pointer-events-none absolute left-0 top-14 h-3 w-36 -rotate-9 bg-accent/62" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-14 w-14 bg-secondary/20" />
      <Container>
        <SectionHeading
          eyebrow="Featured Catalog"
          title="Featured Export Products"
          description="Explore selected products across agricultural, marine, spices, coconut-based, fresh and frozen, and natural plant-based categories."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <ProductCard
              key={item.id}
              slug={item.slug}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              category={item.category}
              whatsappHref={getWhatsappHref(item.whatsappMessage)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
