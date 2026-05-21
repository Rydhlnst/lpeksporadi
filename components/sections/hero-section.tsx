"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <Image
        src="/chuttersnap-9cCeS9Sg6nU-unsplash.jpg"
        alt="Container port background"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-primary/75" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/92 via-primary/68 to-primary/86" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,hsl(var(--secondary)/0.4),transparent_42%),radial-gradient(circle_at_85%_10%,hsl(var(--accent)/0.16),transparent_36%)]" />

      <Container className="relative z-10 flex min-h-[calc(100svh-84px)] items-center py-16 md:min-h-[calc(100svh-92px)] md:py-20">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-foreground/75">
            Premium Global Freight Partner
          </p>
          <h1 className="mt-6 lp-hero-title text-primary-foreground">
            We Are PT  Exporindo Agro Lestari
          </h1>
          <p className="mt-6 max-w-3xl lp-body-lg text-primary-foreground/90">
            Indonesia is rich country that has many export quality products, and we are proud to
            be one of best export companies that can serve it, our products come from natural and
            competitive products that come from Indonesia&apos;s natural wealth.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg" variant="accent" className="h-14 px-10 font-semibold">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild size="lg" variant="glass" className="h-14 px-10 font-semibold">
              <Link href="/catalog">Our Catalogs</Link>
            </Button>
          </div>
        </div>
      </Container>

      <div
        className="absolute inset-x-0 bottom-0 z-10 h-24 bg-background md:h-28"
        style={{ clipPath: "polygon(0 55%, 100% 0, 100% 100%, 0 100%)" }}
      />
    </section>
  );
}

