import { NextRequest, NextResponse } from "next/server";
import { readDb } from "@/lib/store";

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = (searchParams.get("q") || "").trim();
  const category = (searchParams.get("category") || "").trim();
  const status = (searchParams.get("status") || "").trim();
  const sort = (searchParams.get("sort") || "recent").trim();

  const db = readDb();
  let list = db.procedures.filter((p) => p.published);

  if (category && category !== "all") {
    const matchedCat = db.categories.find(
      (c) => c.id === category || c.slug === category
    );
    if (matchedCat) {
      list = list.filter((p) => p.categoryId === matchedCat.id);
    } else {
      list = [];
    }
  }

  if (status && status !== "all") {
    list = list.filter((p) => p.verificationStatus === status);
  }

  if (query) {
    const qNorm = normalize(query);
    const terms = qNorm.split(/\s+/).filter(Boolean);
    list = list.filter((p) => {
      const haystack = normalize(
        [
          p.title.ar,
          p.title.fr,
          p.title.en,
          p.description.ar,
          p.description.fr,
          p.description.en,
          ...p.keywords,
          ...p.requiredDocuments.ar,
          ...p.requiredDocuments.fr,
          ...p.requiredDocuments.en,
          p.sourceOrganization.ar,
          p.sourceOrganization.fr,
          p.sourceOrganization.en,
        ].join(" ")
      );
      return terms.every((t) => haystack.includes(t));
    });
  }

  if (sort === "popular") {
    list = [...list].sort((a, b) => b.viewsCount - a.viewsCount);
  } else {
    list = [...list].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  const enriched = list.map((proc) => ({
    ...proc,
    category: db.categories.find((c) => c.id === proc.categoryId) || null,
  }));

  return NextResponse.json({ procedures: enriched, total: enriched.length });
}
