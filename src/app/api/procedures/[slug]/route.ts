import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const db = readDb();
  const proc = db.procedures.find((p) => p.slug === slug && p.published);
  if (!proc) {
    return NextResponse.json({ error: "Procedure not found" }, { status: 404 });
  }

  proc.viewsCount += 1;

  const user = await getCurrentUser();
  let isSaved = false;
  if (user) {
    isSaved = db.savedProcedures.some(
      (s) => s.userId === user.id && s.procedureId === proc.id
    );
    db.recentViews = db.recentViews.filter(
      (v) => !(v.userId === user.id && v.procedureId === proc.id)
    );
    db.recentViews.unshift({
      id: `view-${crypto.randomUUID()}`,
      userId: user.id,
      procedureId: proc.id,
      viewedAt: new Date().toISOString(),
    });
    if (db.recentViews.length > 200) {
      db.recentViews = db.recentViews.slice(0, 200);
    }
  }

  writeDb(db);

  const category = db.categories.find((c) => c.id === proc.categoryId) || null;
  const related = db.procedures
    .filter((p) => p.published && p.categoryId === proc.categoryId && p.id !== proc.id)
    .slice(0, 3);

  return NextResponse.json({ procedure: proc, category, isSaved, related });
}
