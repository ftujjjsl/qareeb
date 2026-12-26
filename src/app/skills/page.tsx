import type { Metadata } from "next";
import { SkillDisplay } from "@/components/portfolio/SkillDisplay";

export const metadata: Metadata = {
  title: "SKILLS & TECHNOLOGIES",
  description:
    "Technical and personal skills of Adam Loulid: HTML, CSS, JavaScript, Arduino Basics, AI-assisted development, and creative problem solving.",
};

export default function SkillsPage() {
  return <SkillDisplay />;
}
