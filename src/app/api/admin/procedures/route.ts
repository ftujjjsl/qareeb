import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireAdmin } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import { procedureCreateSchema } from "@/lib/validation";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = readDb();
  const procedures = db.procedures.map((p) => ({
    ...p,
    category: db.categories.find((c) => c.id === p.categoryId) || null,
  }));
  return NextResponse.json({ procedures });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = procedureCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = readDb();
    if (db.procedures.some((p) => p.slug === parsed.data.slug)) {
      return NextResponse.json(
        { error: "A procedure with this slug already exists." },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const procedure = {
      id: `proc-${crypto.randomUUID()}`,
      ...parsed.data,
      fees: null,
      processingTime: null,
      lastVerifiedAt:
        parsed.data.verificationStatus === "verified"
          ? parsed.data.lastVerifiedAt || now
          : parsed.data.lastVerifiedAt || null,
      viewsCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    db.procedures.unshift(procedure);
    db.auditLogs.unshift({
      id: `audit-${crypto.randomUUID()}`,
      actorId: admin.id,
      actorEmail: admin.email,
      action: "PROCEDURE_CREATED",
      entityType: "procedure",
      entityId: procedure.id,
      createdAt: now,
    });
    writeDb(db);

    return NextResponse.json({ procedure }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
