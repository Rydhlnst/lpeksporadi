import { ProductCard } from "@/components/cards/product-card";
import { Container } from "@/components/layout/container";
import { catalogItems } from "@/constants/catalog";
import { getWhatsappHref } from "@/constants/site";

export function CatalogGridSection() {
  return (
    <section className="lp-surface-light py-14 md:py-20">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {catalogItems.map((item) => (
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
