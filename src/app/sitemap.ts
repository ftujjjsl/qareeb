import type { MetadataRoute } from "next";
import { readDb } from "@/lib/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const db = readDb();

  const staticRoutes = [
    "",
    "/about",
    "/features",
    "/procedures",
    "/categories",
    "/faq",
    "/contact",
    "/privacy",
    "/terms",
    "/login",
    "/register",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const procedureRoutes = db.procedures
    .filter((p) => p.published)
    .map((p) => ({
      url: `${baseUrl}/procedures/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  return [...staticRoutes, ...procedureRoutes];
}
