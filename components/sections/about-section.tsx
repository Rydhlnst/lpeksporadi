import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export function AboutSection() {
  return (
    <section className="lp-surface-light py-16 md:py-24 lg:py-28">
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
            <Skeleton className="h-[230px] w-full rounded-3xl bg-muted md:h-[280px]" />
            <Skeleton className="h-[230px] w-full rounded-3xl bg-muted md:h-[280px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}

