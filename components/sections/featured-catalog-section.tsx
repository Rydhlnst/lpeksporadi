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
          title="Highlighted Services For Business Growth"
          description="Explore selected services that clients often choose to improve visibility and lead quality."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((item) => (
            <ProductCard
              key={item.id}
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
