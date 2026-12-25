import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireAdmin } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import { categoryCreateSchema } from "@/lib/validation";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = readDb();
  const categories = [...db.categories]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((c) => ({
      ...c,
      procedureCount: db.procedures.filter((p) => p.categoryId === c.id).length,
    }));
  return NextResponse.json({ categories });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = categoryCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = readDb();
    if (db.categories.some((c) => c.slug === parsed.data.slug)) {
      return NextResponse.json({ error: "Slug already exists" }, { status: 409 });
    }

    const now = new Date().toISOString();
    const category = {
      id: `cat-${crypto.randomUUID()}`,
      ...parsed.data,
      createdAt: now,
    };
    db.categories.push(category);
    db.auditLogs.unshift({
      id: `audit-${crypto.randomUUID()}`,
      actorId: admin.id,
      actorEmail: admin.email,
      action: "CATEGORY_CREATED",
      entityType: "category",
      entityId: category.id,
      createdAt: now,
    });
    writeDb(db);

    return NextResponse.json({ category }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
