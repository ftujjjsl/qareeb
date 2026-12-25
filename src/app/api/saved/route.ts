import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";

export async function GET() {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const saved = db.savedProcedures
    .filter((s) => s.userId === user.id)
    .map((s) => {
      const procedure = db.procedures.find((p) => p.id === s.procedureId) || null;
      const category = procedure
        ? db.categories.find((c) => c.id === procedure.categoryId) || null
        : null;
      return { ...s, procedure, category };
    })
    .filter((s) => s.procedure !== null);

  return NextResponse.json({ saved });
}

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const procedureId = String(body.procedureId || "").trim();
    const folder = String(body.folder || "general").trim().slice(0, 60) || "general";
    if (!procedureId) {
      return NextResponse.json({ error: "procedureId is required" }, { status: 400 });
    }

    const db = readDb();
    const proc = db.procedures.find((p) => p.id === procedureId && p.published);
    if (!proc) {
      return NextResponse.json({ error: "Procedure not found" }, { status: 404 });
    }

    const existing = db.savedProcedures.find(
      (s) => s.userId === user.id && s.procedureId === procedureId
    );
    if (existing) {
      existing.folder = folder;
      writeDb(db);
      return NextResponse.json({ saved: existing, alreadySaved: true });
    }

    const entry = {
      id: `saved-${crypto.randomUUID()}`,
      userId: user.id,
      procedureId,
      folder,
      createdAt: new Date().toISOString(),
    };
    db.savedProcedures.unshift(entry);
    writeDb(db);
    return NextResponse.json({ saved: entry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const procedureId = searchParams.get("procedureId");
  const id = searchParams.get("id");

  const db = readDb();
  const before = db.savedProcedures.length;
  db.savedProcedures = db.savedProcedures.filter((s) => {
    if (s.userId !== user.id) return true;
    if (id && s.id === id) return false;
    if (procedureId && s.procedureId === procedureId) return false;
    return true;
  });

  if (db.savedProcedures.length === before) {
    return NextResponse.json({ error: "Bookmark not found" }, { status: 404 });
  }

  writeDb(db);
  return NextResponse.json({ ok: true });
}
