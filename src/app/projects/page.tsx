import type { Metadata } from "next";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";

export const metadata: Metadata = {
  title: "SELECTED WORK",
  description:
    "Selected projects by Adam Loulid: QAREEB, Educational Video Platform, and Smart Water Recycling.",
};

export default function ProjectsPage() {
  return <ProjectGallery />;
}
