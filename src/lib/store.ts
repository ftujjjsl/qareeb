import fs from "fs";
import path from "path";
import { DatabaseSchema, SafeUser, UserProfile } from "./types";
import { getSeedCategories, getSeedProcedures, getSeedUsers } from "./seed-data";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "qareeb-db.json");

function createInitialDb(): DatabaseSchema {
  return {
    users: getSeedUsers(),
    categories: getSeedCategories(),
    procedures: getSeedProcedures(),
    savedProcedures: [],
    checklists: [],
    checklistItems: [],
    reminders: [],
    assistantConversations: [],
    assistantMessages: [],
    auditLogs: [
      {
        id: "audit-seed",
        actorId: "user-admin",
        actorEmail: "admin@qareeb.ma",
        action: "SEED_INITIALIZED",
        entityType: "system",
        entityId: "qareeb-demo",
        createdAt: "2026-12-01T10:00:00.000Z",
      },
    ],
    contactMessages: [],
    recentViews: [],
  };
}

let cachedDb: DatabaseSchema | null = null;

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function readDb(): DatabaseSchema {
  if (cachedDb) return cachedDb;
  ensureDir();
  if (!fs.existsSync(DB_FILE)) {
    const initial = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
    cachedDb = initial;
    return cachedDb;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    cachedDb = JSON.parse(raw) as DatabaseSchema;
    return cachedDb;
  } catch {
    const initial = createInitialDb();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf-8");
    cachedDb = initial;
    return cachedDb;
  }
}

export function writeDb(db: DatabaseSchema): void {
  ensureDir();
  cachedDb = db;
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), "utf-8");
  fs.renameSync(tmpFile, DB_FILE);
}

export function toSafeUser(user: UserProfile): SafeUser {
  const { passwordHash: _removed, ...safe } = user;
  void _removed;
  return safe;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function isAiConfigured(): boolean {
  return Boolean(process.env.AI_API_KEY && process.env.AI_API_KEY.trim().length > 0);
}
