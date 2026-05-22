"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/container";
import { navigationItems } from "@/constants/navigation";
import { siteConfig } from "@/constants/site";

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isOverlay = isHomePage && !isScrolled;

  return (
    <header
      className={`z-50 transition-all duration-300 ${isHomePage ? "fixed inset-x-0 top-0" : "sticky top-0"} ${
        isOverlay
          ? "bg-transparent shadow-none"
          : "bg-primary/96 shadow-[0_10px_24px_-14px_hsl(var(--foreground)/0.95)]"
      }`}
    >
      <Container className="py-3 md:py-4">
        <nav className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className={`text-2xl font-semibold tracking-tight transition-colors ${
              isOverlay ? "text-primary-foreground" : "text-primary-foreground"
            }`}
          >
            <span>{siteConfig.name}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 md:gap-8">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`pb-1 text-base transition-colors ${
                    isActive
                      ? "text-primary-foreground font-semibold underline underline-offset-8 decoration-2"
                      : isOverlay
                        ? "text-primary-foreground/80 hover:text-primary-foreground font-medium"
                        : "text-primary-foreground/75 hover:text-primary-foreground font-medium"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </Container>
    </header>
  );
}


