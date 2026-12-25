import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import { checklistCreateSchema } from "@/lib/validation";

export async function GET() {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const checklists = db.checklists
    .filter((c) => c.userId === user.id)
    .sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .map((c) => ({
      ...c,
      items: db.checklistItems.filter((i) => i.checklistId === c.id),
      procedure: c.procedureId
        ? db.procedures.find((p) => p.id === c.procedureId) || null
        : null,
    }));

  return NextResponse.json({ checklists });
}

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = checklistCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid checklist data", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = readDb();
    const now = new Date().toISOString();
    const checklist = {
      id: `chk-${crypto.randomUUID()}`,
      userId: user.id,
      procedureId: parsed.data.procedureId || null,
      title: parsed.data.title,
      createdAt: now,
      updatedAt: now,
    };

    const items = (parsed.data.items || []).map((title) => ({
      id: `chki-${crypto.randomUUID()}`,
      checklistId: checklist.id,
      title,
      completed: false,
      notes: "",
      createdAt: now,
      updatedAt: now,
    }));

    db.checklists.unshift(checklist);
    db.checklistItems.push(...items);
    writeDb(db);

    return NextResponse.json({ checklist: { ...checklist, items } }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
