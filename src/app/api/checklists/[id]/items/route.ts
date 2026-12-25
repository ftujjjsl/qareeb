import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import { checklistItemCreateSchema } from "@/lib/validation";

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const db = readDb();
  const checklist = db.checklists.find((c) => c.id === id && c.userId === user.id);
  if (!checklist) {
    return NextResponse.json({ error: "Checklist not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    const parsed = checklistItemCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid item data" }, { status: 400 });
    }

    const now = new Date().toISOString();
    const item = {
      id: `chki-${crypto.randomUUID()}`,
      checklistId: checklist.id,
      title: parsed.data.title,
      completed: false,
      notes: parsed.data.notes || "",
      createdAt: now,
      updatedAt: now,
    };

    db.checklistItems.push(item);
    checklist.updatedAt = now;
    writeDb(db);
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
