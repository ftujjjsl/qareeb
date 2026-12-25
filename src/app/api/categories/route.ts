import { NextResponse } from "next/server";
import { readDb } from "@/lib/store";

export async function GET() {
  const db = readDb();
  const categories = db.categories
    .filter((c) => c.visible)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((cat) => ({
      ...cat,
      procedureCount: db.procedures.filter(
        (p) => p.published && p.categoryId === cat.id
      ).length,
    }));

  return NextResponse.json({ categories });
}
