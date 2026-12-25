import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/store";
import { reminderCreateSchema } from "@/lib/validation";

export async function GET() {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const reminders = db.reminders
    .filter((r) => r.userId === user.id)
    .sort(
      (a, b) =>
        new Date(a.reminderDate).getTime() - new Date(b.reminderDate).getTime()
    )
    .map((r) => ({
      ...r,
      procedure: r.procedureId
        ? db.procedures.find((p) => p.id === r.procedureId) || null
        : null,
    }));

  return NextResponse.json({ reminders });
}

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = reminderCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid reminder data", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = readDb();
    const reminder = {
      id: `rem-${crypto.randomUUID()}`,
      userId: user.id,
      title: parsed.data.title,
      description: parsed.data.description || "",
      reminderDate: parsed.data.reminderDate,
      completed: false,
      procedureId: parsed.data.procedureId || null,
      createdAt: new Date().toISOString(),
    };

    db.reminders.push(reminder);
    writeDb(db);
    return NextResponse.json({ reminder }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
