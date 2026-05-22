import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export function AboutSection() {
  return (
    <section className="relative isolate overflow-hidden lp-surface-light py-16 md:py-24 lg:py-28">
      <div className="pointer-events-none absolute right-0 top-14 h-16 w-20 bg-secondary/20" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-20 w-16 bg-accent/22" />
      <div className="pointer-events-none absolute right-[11%] top-28 h-3 w-40 -rotate-12 bg-accent/55" />
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div>
            <h2 className="lp-section-title text-foreground">About Us</h2>
            <div className="lp-accent-bar mt-6 w-48" />

            <p className="mt-12 max-w-4xl lp-body-lg text-foreground">
              PT  Exporindo Agro Lestari is an Indonesian export company dedicated to bringing the
              nation&apos;s best agricultural, FMCG, and seafood products to global markets.
            </p>
            <p className="mt-5 max-w-4xl lp-body text-muted-foreground">
              We work hand in hand with local farmers and producers to deliver authentic,
              high-quality goods that reflect Indonesia&apos;s rich culture and natural abundance.
              Every shipment is built to connect local creators with international buyers through
              professionalism, consistency, and trust.
            </p>
          </div>

          <div className="grid gap-6">
            <Skeleton className="h-[230px] w-full rounded-xl bg-muted md:h-[280px]" />
            <Skeleton className="h-[230px] w-full rounded-xl bg-muted md:h-[280px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}

