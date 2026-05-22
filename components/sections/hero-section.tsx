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
      <div className="absolute inset-0 bg-black/20" />
      <div className="pointer-events-none absolute left-5 top-24 h-24 w-2 bg-accent/90" />
      <div className="pointer-events-none absolute right-8 top-28 h-3 w-44 -rotate-[10deg] bg-secondary/90" />
      <div className="pointer-events-none absolute bottom-28 right-0 h-28 w-20 bg-accent/25" />
      <Container className="relative z-10 flex min-h-[calc(100svh-84px)] items-center pb-20 pt-44 md:min-h-[calc(100svh-92px)] md:py-20">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-primary-foreground/75">
            Indonesian Export Company
          </p>
          <h1 className="mt-6 lp-hero-title text-primary-foreground">
            Exporting Quality Indonesian Agricultural Products to the World
          </h1>
          <p className="mt-6 max-w-3xl lp-body-lg text-primary-foreground/90">
            PT Exporindo Agro Lestari delivers selected agricultural, marine, and natural-based
            products to international markets. We are committed to quality, integrity, and
            responsible business practices in every shipment.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg" variant="accent" className="h-14 rounded-md px-10 font-semibold">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="h-14 rounded-md px-10 font-semibold">
              <Link href="/catalog">View Product Catalog</Link>
            </Button>
          </div>
        </div>
      </Container>

      <div
        className="absolute inset-x-0 bottom-0 z-10 h-36 bg-background md:hidden"
        style={{ clipPath: "polygon(0 78%, 100% 56%, 100% 100%, 0 100%)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 z-10 hidden h-28 bg-background md:block"
        style={{ clipPath: "polygon(0 55%, 100% 0, 100% 100%, 0 100%)" }}
      />
    </section>
  );
}

