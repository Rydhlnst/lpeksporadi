import { ProductCard } from "@/components/cards/product-card";
import { Container } from "@/components/layout/container";
import { catalogItems } from "@/constants/catalog";
import { getWhatsappHref } from "@/constants/site";

export function CatalogGridSection() {
  const previewItems = catalogItems.slice(0, 9);

  return (
    <section id="product-list" className="relative isolate overflow-hidden lp-surface-light py-14 md:py-20">
      <div className="pointer-events-none absolute left-0 top-10 h-14 w-14 bg-secondary/16" />
      <div className="pointer-events-none absolute right-0 bottom-12 h-3 w-36 -rotate-6 bg-accent/60" />
      <Container>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {previewItems.map((item) => (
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
