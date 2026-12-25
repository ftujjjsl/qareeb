import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import { reminderUpdateSchema } from "@/lib/validation";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const db = readDb();
  const reminder = db.reminders.find((r) => r.id === id && r.userId === user.id);
  if (!reminder) {
    return NextResponse.json({ error: "Reminder not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    const parsed = reminderUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid reminder update" }, { status: 400 });
    }

    if (parsed.data.title !== undefined) reminder.title = parsed.data.title;
    if (parsed.data.description !== undefined) reminder.description = parsed.data.description;
    if (parsed.data.reminderDate !== undefined) reminder.reminderDate = parsed.data.reminderDate;
    if (parsed.data.completed !== undefined) reminder.completed = parsed.data.completed;
    if (parsed.data.procedureId !== undefined) reminder.procedureId = parsed.data.procedureId;

    writeDb(db);
    return NextResponse.json({ reminder });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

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
  const before = db.reminders.length;
  db.reminders = db.reminders.filter((r) => !(r.id === id && r.userId === user.id));
  if (db.reminders.length === before) {
    return NextResponse.json({ error: "Reminder not found" }, { status: 404 });
  }

  writeDb(db);
  return NextResponse.json({ ok: true });
}
