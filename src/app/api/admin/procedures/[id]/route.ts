import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireAdmin } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import { isSafeExternalUrl } from "@/lib/validation";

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
  const proc = db.procedures.find((p) => p.id === id);
  if (!proc) {
    return NextResponse.json({ error: "Procedure not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    const now = new Date().toISOString();

    if (typeof body.published === "boolean") proc.published = body.published;
    if (
      body.verificationStatus &&
      ["verified", "needs_review", "unverified"].includes(body.verificationStatus)
    ) {
      proc.verificationStatus = body.verificationStatus;
      if (body.verificationStatus === "verified") {
        proc.lastVerifiedAt = body.lastVerifiedAt || now;
      }
    }
    if (typeof body.categoryId === "string" && body.categoryId.trim()) {
      proc.categoryId = body.categoryId.trim();
    }
    if (typeof body.officialSourceUrl === "string" && isSafeExternalUrl(body.officialSourceUrl)) {
      proc.officialSourceUrl = body.officialSourceUrl.trim();
    }
    if (body.title?.ar) proc.title.ar = String(body.title.ar).trim();
    if (body.title?.fr) proc.title.fr = String(body.title.fr).trim();
    if (body.title?.en) proc.title.en = String(body.title.en).trim();

    proc.updatedAt = now;
    db.auditLogs.unshift({
      id: `audit-${crypto.randomUUID()}`,
      actorId: admin.id,
      actorEmail: admin.email,
      action: "PROCEDURE_UPDATED",
      entityType: "procedure",
      entityId: proc.id,
      createdAt: now,
    });
    writeDb(db);

    return NextResponse.json({ procedure: proc });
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
  const before = db.procedures.length;
  db.procedures = db.procedures.filter((p) => p.id !== id);
  if (db.procedures.length === before) {
    return NextResponse.json({ error: "Procedure not found" }, { status: 404 });
  }

  db.savedProcedures = db.savedProcedures.filter((s) => s.procedureId !== id);
  db.auditLogs.unshift({
    id: `audit-${crypto.randomUUID()}`,
    actorId: admin.id,
    actorEmail: admin.email,
    action: "PROCEDURE_DELETED",
    entityType: "procedure",
    entityId: id,
    createdAt: new Date().toISOString(),
  });
  writeDb(db);

  return NextResponse.json({ ok: true });
}
