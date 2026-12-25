import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { isAiConfigured, isSupabaseConfigured, readDb } from "@/lib/store";

export async function GET() {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const db = readDb();
  const now = Date.now();
  const ninetyDaysMs = 90 * 24 * 60 * 60 * 1000;

  const needsReview = db.procedures.filter((p) => p.verificationStatus === "needs_review");
  const unverified = db.procedures.filter((p) => p.verificationStatus === "unverified");
  const expiredReview = db.procedures.filter(
    (p) =>
      p.lastVerifiedAt &&
      now - new Date(p.lastVerifiedAt).getTime() > ninetyDaysMs
  );

  return NextResponse.json({
    stats: {
      totalUsers: db.users.length,
      totalProcedures: db.procedures.length,
      totalCategories: db.categories.length,
      totalSaved: db.savedProcedures.length,
      needsReviewCount: needsReview.length,
      unverifiedCount: unverified.length,
      expiredReviewCount: expiredReview.length,
      contactMessagesCount: db.contactMessages.length,
    },
    recentAuditLogs: db.auditLogs.slice(0, 15),
    recentMessages: db.contactMessages.slice(0, 10),
    quality: {
      needsReview,
      unverified,
      expiredReview,
    },
    system: {
      aiConfigured: isAiConfigured(),
      supabaseConfigured: isSupabaseConfigured(),
      authMode: isSupabaseConfigured() ? "supabase" : "demo-local",
    },
  });
}
