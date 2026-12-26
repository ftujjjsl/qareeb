import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { ProjectDetailView } from "@/components/portfolio/ProjectDetailView";

export const metadata: Metadata = {
  title: "PROJECT 03 — SMART WATER RECYCLING",
  description:
    "Smart Water Recycling student environmental technology project exploring wastewater recycling and Arduino-based ideas.",
};

export default function WaterRecyclingPage() {
  const project = PROJECTS.find((p) => p.slug === "water-recycling");
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}
