import { NextResponse } from "next/server";
import { requireUser } from "@/lib/auth";
import { isAiConfigured, isSupabaseConfigured, readDb } from "@/lib/store";

export async function GET() {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const savedEntries = db.savedProcedures.filter((s) => s.userId === user.id);
  const checklists = db.checklists.filter((c) => c.userId === user.id);
  const checklistIds = new Set(checklists.map((c) => c.id));
  const items = db.checklistItems.filter((i) => checklistIds.has(i.checklistId));
  const completedItems = items.filter((i) => i.completed).length;
  const pendingItems = items.filter((i) => !i.completed).length;
  const reminders = db.reminders.filter((r) => r.userId === user.id);
  const upcomingReminders = reminders
    .filter((r) => !r.completed)
    .sort((a, b) => new Date(a.reminderDate).getTime() - new Date(b.reminderDate).getTime())
    .slice(0, 5);

  const recentViews = db.recentViews
    .filter((v) => v.userId === user.id)
    .slice(0, 4)
    .map((v) => db.procedures.find((p) => p.id === v.procedureId && p.published))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const popularProcedures = [...db.procedures]
    .filter((p) => p.published)
    .sort((a, b) => b.viewsCount - a.viewsCount)
    .slice(0, 4);

  const savedProcedures = savedEntries
    .slice(0, 4)
    .map((s) => db.procedures.find((p) => p.id === s.procedureId && p.published))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const activeChecklists = checklists
    .slice(0, 4)
    .map((c) => ({
      ...c,
      items: db.checklistItems.filter((i) => i.checklistId === c.id),
    }));

  return NextResponse.json({
    stats: {
      savedCount: savedEntries.length,
      completedItems,
      pendingItems,
      upcomingRemindersCount: reminders.filter((r) => !r.completed).length,
    },
    upcomingReminders,
    recentViews,
    popularProcedures,
    savedProcedures,
    activeChecklists,
    system: {
      aiConfigured: isAiConfigured(),
      supabaseConfigured: isSupabaseConfigured(),
    },
  });
}
