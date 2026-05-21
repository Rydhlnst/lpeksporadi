import Link from "next/link";
import Image from "next/image";
import { FaEnvelope, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/constants/site";

export function Footer() {
  return (
    <footer className="bg-background text-foreground">
      <Container className="py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.3fr]">
          <div>
            <div className="relative h-36 w-36 md:h-44 md:w-44">
              <Image
                src="/images/logo-exporindo.png"
                alt="Exporindo Agro logo"
                fill
                className="object-contain"
                sizes="(min-width: 768px) 176px, 144px"
              />
            </div>

            <p className="mt-7 lp-subheading text-foreground">{siteConfig.name}</p>
            <p className="mt-5 lp-body text-foreground/75">
              Pepedan, Tegal Regency
              <br />
              Central Java - Indonesia
            </p>
          </div>

          <div>
            <p className="max-w-5xl lp-body text-foreground/75">
              Delivering trusted export solutions with a focus on quality, reliability, and
              long-term partnerships across global markets.
            </p>

            <div className="mt-10 grid gap-12 md:grid-cols-2">
              <div>
                <p className="lp-subheading text-foreground">More Information</p>
                <ul className="mt-7 space-y-5">
                  <li className="flex items-center gap-4 lp-body">
                    <span className="h-3.5 w-3.5 rounded-full bg-accent/90" aria-hidden />
                    <Link href="#" className="font-semibold text-foreground hover:text-accent">
                      Privacy and Policy
                    </Link>
                  </li>
                  <li className="flex items-center gap-4 lp-body text-foreground/75">
                    <span className="h-3.5 w-3.5 rounded-full bg-accent/90" aria-hidden />
                    <Link href="#" className="hover:text-accent">
                      Terms &amp; Conditions
                    </Link>
                  </li>
                  <li className="flex items-center gap-4 lp-body text-foreground/75">
                    <span className="h-3.5 w-3.5 rounded-full bg-accent/90" aria-hidden />
                    <Link href="#" className="hover:text-accent">
                      Operational Hour
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="lp-subheading text-foreground">Let&apos;s get connected</p>
                <ul className="mt-7 space-y-5">
                  <li className="flex items-center gap-4 lp-body">
                    <FaInstagram className="h-5 w-5 text-accent md:h-6 md:w-6" />
                    <a href="#" className="font-semibold text-foreground hover:text-accent">
                      exporindo.agro
                    </a>
                  </li>
                  <li className="flex items-center gap-4 lp-body">
                    <FaEnvelope className="h-5 w-5 text-accent md:h-6 md:w-6" />
                    <a
                      href="mailto:contact@exporindoagro.co.id"
                      className="font-semibold text-foreground hover:text-accent"
                    >
                      contact@exporindoagro.co.id
                    </a>
                  </li>
                  <li className="flex items-center gap-4 lp-body">
                    <FaLinkedinIn className="h-5 w-5 text-accent md:h-6 md:w-6" />
                    <a href="#" className="font-semibold text-foreground hover:text-accent">
                      pt-exporindo-agro-lestari
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-sm text-foreground/65 md:text-base">
          (c) {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
