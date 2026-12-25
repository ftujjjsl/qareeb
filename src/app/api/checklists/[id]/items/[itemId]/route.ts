import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import { checklistItemUpdateSchema } from "@/lib/validation";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string; itemId: string }> }
) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, itemId } = await context.params;
  const db = readDb();
  const checklist = db.checklists.find((c) => c.id === id && c.userId === user.id);
  if (!checklist) {
    return NextResponse.json({ error: "Checklist not found" }, { status: 404 });
  }

  const item = db.checklistItems.find(
    (i) => i.id === itemId && i.checklistId === checklist.id
  );
  if (!item) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    const parsed = checklistItemUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
    }

    const now = new Date().toISOString();
    if (parsed.data.title !== undefined) item.title = parsed.data.title;
    if (parsed.data.completed !== undefined) item.completed = parsed.data.completed;
    if (parsed.data.notes !== undefined) item.notes = parsed.data.notes;
    item.updatedAt = now;
    checklist.updatedAt = now;
    writeDb(db);
    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string; itemId: string }> }
) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, itemId } = await context.params;
  const db = readDb();
  const checklist = db.checklists.find((c) => c.id === id && c.userId === user.id);
  if (!checklist) {
    return NextResponse.json({ error: "Checklist not found" }, { status: 404 });
  }

  const before = db.checklistItems.length;
  db.checklistItems = db.checklistItems.filter(
    (i) => !(i.id === itemId && i.checklistId === checklist.id)
  );
  if (db.checklistItems.length === before) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }

  checklist.updatedAt = new Date().toISOString();
  writeDb(db);
  return NextResponse.json({ ok: true });
}
