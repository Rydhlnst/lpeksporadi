import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

const placeholderCards = [
  "Agricultural Products",
  "Marine Products",
  "Spices & Herbs",
  "Coconut-Based Products",
  "Fresh & Frozen Food Products",
  "Natural Plant-Based Products",
];

export function CatalogPlaceholderSection() {
  return (
    <section className="relative isolate overflow-hidden lp-surface-soft py-16 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-0 top-1/4 h-20 w-3 bg-secondary/80" />
      <div className="pointer-events-none absolute right-0 top-10 h-3 w-40 -rotate-12 bg-accent/60" />
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="lp-section-title text-foreground">Product Categories</h2>
          <p className="mt-10 lp-body-lg text-muted-foreground">
            Explore product categories prepared to support international market needs with a focus
            on quality, consistency, and reliability.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {placeholderCards.map((item) => (
            <article key={item} className="lp-card-light px-8 py-10 md:px-10 md:py-12">
              <div className="mx-auto flex max-w-[260px] flex-col items-center">
                <Skeleton className="h-24 w-24 rounded-lg md:h-28 md:w-28" />
                <Skeleton className="mt-10 h-10 w-full rounded-lg md:h-12" />
                <Skeleton className="mt-4 h-10 w-[88%] rounded-lg md:h-12" />
                <Skeleton className="mt-6 h-7 w-[62%] rounded-lg md:h-8" />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
