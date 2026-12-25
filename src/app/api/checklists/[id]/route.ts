import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const db = readDb();
  const target = db.checklists.find((c) => c.id === id && c.userId === user.id);
  if (!target) {
    return NextResponse.json({ error: "Checklist not found" }, { status: 404 });
  }

  db.checklists = db.checklists.filter((c) => c.id !== id);
  db.checklistItems = db.checklistItems.filter((i) => i.checklistId !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
