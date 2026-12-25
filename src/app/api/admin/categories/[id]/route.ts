import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireAdmin } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const db = readDb();
  const cat = db.categories.find((c) => c.id === id);
  if (!cat) {
    return NextResponse.json({ error: "Category not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    if (typeof body.visible === "boolean") cat.visible = body.visible;
    if (body.name?.ar) cat.name.ar = String(body.name.ar).trim();
    if (body.name?.fr) cat.name.fr = String(body.name.fr).trim();
    if (body.name?.en) cat.name.en = String(body.name.en).trim();
    if (body.description?.ar !== undefined) cat.description.ar = String(body.description.ar).trim();
    if (body.description?.fr !== undefined) cat.description.fr = String(body.description.fr).trim();
    if (body.description?.en !== undefined) cat.description.en = String(body.description.en).trim();

    db.auditLogs.unshift({
      id: `audit-${crypto.randomUUID()}`,
      actorId: admin.id,
      actorEmail: admin.email,
      action: "CATEGORY_UPDATED",
      entityType: "category",
      entityId: cat.id,
      createdAt: new Date().toISOString(),
    });
    writeDb(db);
    return NextResponse.json({ category: cat });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  const db = readDb();
  if (db.procedures.some((p) => p.categoryId === id)) {
    return NextResponse.json(
      { error: "Cannot delete a category that still has procedures assigned." },
      { status: 409 }
    );
  }

  const before = db.categories.length;
  db.categories = db.categories.filter((c) => c.id !== id);
  if (db.categories.length === before) {
    return NextResponse.json({ error: "Category not found" }, { status: 404 });
  }

  db.auditLogs.unshift({
    id: `audit-${crypto.randomUUID()}`,
    actorId: admin.id,
    actorEmail: admin.email,
    action: "CATEGORY_DELETED",
    entityType: "category",
    entityId: id,
    createdAt: new Date().toISOString(),
  });
  writeDb(db);
  return NextResponse.json({ ok: true });
}
