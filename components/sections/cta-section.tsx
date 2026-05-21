import Link from "next/link";

export function CtaSection() {
  return (
    <section className="relative w-full bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <h2 className="lp-hero-title text-primary-foreground">What are you waiting for?</h2>
        <p className="mx-auto mt-6 max-w-4xl lp-body-lg text-primary-foreground/80 md:mt-8">
          Interested in partnering with us? Explore our catalogs and discover Indonesia&apos;s
          finest Agricultural and FMCG products. Let&apos;s work together to bring authentic local
          goods to the global market
        </p>
        <div className="mt-10 md:mt-12">
          <Link
            href="/contact"
            className="lp-btn-freight-primary inline-flex h-14 items-center justify-center px-7 text-sm font-semibold tracking-[0.08em] md:h-16 md:px-14 md:text-base"
          >
            CONTACT US TO START YOUR EXPORT JOURNEY!
          </Link>
        </div>
      </div>
    </section>
  );
}

