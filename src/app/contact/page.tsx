import type { Metadata } from "next";
import { ContactForm } from "@/components/portfolio/ContactForm";

export const metadata: Metadata = {
  title: "CONTACT",
  description:
    "Get in touch with Adam Loulid — Creative Developer, AI Enthusiast, and Digital Creator.",
};

export default function ContactPage() {
  return <ContactForm />;
}
