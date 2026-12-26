import type { Metadata } from "next";
import { AboutView } from "@/components/portfolio/AboutView";

export const metadata: Metadata = {
  title: "ABOUT ME — WHO AM I?",
  description:
    "Biography, interests, learning philosophy, and creative approach of Adam Loulid, young creative developer from Morocco.",
};

export default function AboutPage() {
  return <AboutView />;
}
