import { Skeleton } from "@/components/ui/skeleton";

export function MissionSection() {
  return (
    <section className="lp-surface-light">
      <div className="grid lg:grid-cols-2">
        <div>
          <Skeleton className="h-[320px] w-full rounded-none bg-muted md:h-[440px] lg:h-[640px]" />
        </div>

        <div className="flex items-center px-5 py-14 md:px-10 md:py-16 lg:px-16 lg:py-20">
          <div className="mx-auto w-full max-w-[640px]">
            <h2 className="lp-section-title text-foreground">Our Mission</h2>
            <div className="lp-accent-bar mt-6 w-44" />

            <p className="mt-10 lp-body-lg text-muted-foreground">
              Our mission is to empower Indonesia&apos;s local producers to reach the world by
              delivering high-quality Agricultural, FMCG, and Seafood products with integrity,
              sustainability, and care. We strive to create a transparent supply chain that
              uplifts communities, supports responsible farming and manufacturing, and ensures
              every product we export represents the excellence and authenticity of Indonesia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
