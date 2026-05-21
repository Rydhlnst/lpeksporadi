import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact PT  Exporindo Agro Lestari | Start Your Import Partnership",
  description:
    "Contact PT  Exporindo Agro Lestari for product inquiries, export consultation, and international shipment support for agricultural, FMCG, and seafood products.",
};

export default function ContactPage() {
  return <ContactSection />;
}

