import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { clearSessionCookie, getCurrentUser } from "@/lib/auth";
import { isAiConfigured, isSupabaseConfigured, readDb, toSafeUser, writeDb } from "@/lib/store";
import { profileUpdateSchema } from "@/lib/validation";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({
    user,
    config: {
      supabaseConfigured: isSupabaseConfigured(),
      aiConfigured: isAiConfigured(),
      authMode: isSupabaseConfigured() ? "supabase" : "demo-local",
    },
  });
}

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = profileUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid profile data", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const db = readDb();
    const target = db.users.find((u) => u.id === user.id);
    if (!target) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Never allow updating role via profile endpoint
    if (parsed.data.fullName !== undefined) target.fullName = parsed.data.fullName;
    if (parsed.data.preferredLanguage !== undefined) {
      target.preferredLanguage = parsed.data.preferredLanguage;
    }
    if (parsed.data.theme !== undefined) target.theme = parsed.data.theme;
    if (parsed.data.notificationsEnabled !== undefined) {
      target.notificationsEnabled = parsed.data.notificationsEnabled;
    }
    target.updatedAt = new Date().toISOString();

    writeDb(db);
    return NextResponse.json({ user: toSafeUser(target) });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

export async function DELETE() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const userChecklists = db.checklists
    .filter((c) => c.userId === user.id)
    .map((c) => c.id);
  const userConversations = db.assistantConversations
    .filter((c) => c.userId === user.id)
    .map((c) => c.id);

  db.users = db.users.filter((u) => u.id !== user.id);
  db.savedProcedures = db.savedProcedures.filter((s) => s.userId !== user.id);
  db.checklists = db.checklists.filter((c) => c.userId !== user.id);
  db.checklistItems = db.checklistItems.filter((i) => !userChecklists.includes(i.checklistId));
  db.reminders = db.reminders.filter((r) => r.userId !== user.id);
  db.assistantConversations = db.assistantConversations.filter((c) => c.userId !== user.id);
  db.assistantMessages = db.assistantMessages.filter((m) => !userConversations.includes(m.conversationId));
  db.recentViews = db.recentViews.filter((v) => v.userId !== user.id);
  db.auditLogs.unshift({
    id: `audit-${crypto.randomUUID()}`,
    actorId: user.id,
    actorEmail: user.email,
    action: "USER_DELETED_SELF",
    entityType: "user",
    entityId: user.id,
    createdAt: new Date().toISOString(),
  });

  writeDb(db);
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
