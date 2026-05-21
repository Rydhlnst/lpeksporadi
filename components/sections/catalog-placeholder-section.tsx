import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

const placeholderCards = ["FMCG", "Agriculture", "Seafood"];

export function CatalogPlaceholderSection() {
  return (
    <section className="lp-surface-soft py-16 md:py-24 lg:py-28">
      <Container>
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="lp-section-title text-foreground">Our Catalogs</h2>
          <p className="mt-10 lp-body-lg text-muted-foreground">
            Explore our catalogs and find the best of Indonesia from authentic local harvests to
            trusted FMCG products ready to reach the world
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {placeholderCards.map((item) => (
            <article key={item} className="lp-card-light px-8 py-10 md:px-10 md:py-12">
              <div className="mx-auto flex max-w-[260px] flex-col items-center">
                <Skeleton className="h-24 w-24 rounded-3xl bg-muted md:h-28 md:w-28" />
                <Skeleton className="mt-10 h-10 w-full rounded-xl bg-muted md:h-12" />
                <Skeleton className="mt-4 h-10 w-[88%] rounded-xl bg-muted md:h-12" />
                <Skeleton className="mt-6 h-7 w-[62%] rounded-xl bg-muted md:h-8" />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
