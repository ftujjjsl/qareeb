import type { Metadata } from "next";
import { Timeline } from "@/components/portfolio/Timeline";

export const metadata: Metadata = {
  title: "MY JOURNEY",
  description:
    "Learning timeline of Adam Loulid: programming foundations, Arduino basics, AI-assisted development, and student projects.",
};

export default function JourneyPage() {
  return <Timeline />;
}
