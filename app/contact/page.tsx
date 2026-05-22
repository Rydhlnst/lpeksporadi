import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contact PT Exporindo Agro Lestari | Export Partnership Inquiry",
  description:
    "Contact PT Exporindo Agro Lestari to discuss product availability, export requirements, and partnership opportunities for Indonesian products.",
};

export default function ContactPage() {
  return <ContactSection />;
}

