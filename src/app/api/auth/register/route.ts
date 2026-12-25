import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { readDb, toSafeUser, writeDb } from "@/lib/store";
import { hashPassword } from "@/lib/seed-data";
import { setSessionCookie } from "@/lib/auth";
import { registerSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`register:${ip}`, 15, 60_000).allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, password, preferredLanguage } = parsed.data;
    const normalizedEmail = email.toLowerCase();
    const db = readDb();

    if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const newUser = {
      id: `user-${crypto.randomUUID()}`,
      fullName,
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      preferredLanguage,
      role: "user" as const,
      theme: "light" as const,
      notificationsEnabled: true,
      emailVerified: false,
      createdAt: now,
      updatedAt: now,
    };

    db.users.push(newUser);
    db.auditLogs.unshift({
      id: `audit-${crypto.randomUUID()}`,
      actorId: newUser.id,
      actorEmail: newUser.email,
      action: "USER_REGISTERED",
      entityType: "user",
      entityId: newUser.id,
      createdAt: now,
    });
    writeDb(db);

    await setSessionCookie(newUser.id, newUser.role);

    return NextResponse.json(
      { user: toSafeUser(newUser), mode: "demo-local" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
