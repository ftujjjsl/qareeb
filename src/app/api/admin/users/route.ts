import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { readDb, toSafeUser } from "@/lib/store";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = readDb();
  const users = db.users.map((u) => ({
    ...toSafeUser(u),
    savedCount: db.savedProcedures.filter((s) => s.userId === u.id).length,
    checklistsCount: db.checklists.filter((c) => c.userId === u.id).length,
  }));

  return NextResponse.json({ users });
}
