import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/portfolio";
import { ProjectDetailView } from "@/components/portfolio/ProjectDetailView";

export const metadata: Metadata = {
  title: "PROJECT 02 — J.A.R.V.I.S.",
  description:
    "J.A.R.V.I.S. AI Personal Assistant concept & work in progress by Adam Loulid.",
};

export default function JarvisProjectPage() {
  const project = PROJECTS.find((p) => p.slug === "jarvis");
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}
