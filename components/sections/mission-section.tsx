import { Skeleton } from "@/components/ui/skeleton";

export function MissionSection() {
  return (
    <section className="relative isolate overflow-hidden lp-surface-light">
      <div className="pointer-events-none absolute right-8 top-14 h-24 w-3 bg-secondary/78" />
      <div className="pointer-events-none absolute bottom-12 right-[16%] h-3 w-36 -rotate-6 bg-accent/62" />
      <div className="grid lg:grid-cols-2">
        <div>
          <Skeleton className="h-[320px] w-full rounded-none md:h-[440px] lg:h-[640px]" />
        </div>

        <div className="flex items-center px-5 py-14 md:px-10 md:py-16 lg:px-16 lg:py-20">
          <div className="mx-auto w-full max-w-[640px]">
            <h2 className="lp-section-title text-foreground">Our Mission</h2>
            <div className="lp-accent-bar mt-6 w-44" />

            <p className="mt-10 lp-body-lg text-muted-foreground">
              We help local Indonesian producers reach international markets by delivering export
              products with disciplined quality control and responsible operations. Our team works
              to maintain trust in every stage, from sourcing and preparation to packaging and
              final delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
