export type Language = "ar" | "fr" | "en";
export type Theme = "light" | "dark";
export type UserRole = "user" | "admin";
export type VerificationStatus = "verified" | "needs_review" | "unverified";

export interface LocalizedText {
  ar: string;
  fr: string;
  en: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  passwordHash: string;
  preferredLanguage: Language;
  role: UserRole;
  theme: Theme;
  notificationsEnabled: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export type SafeUser = Omit<UserProfile, "passwordHash">;

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  icon: string;
  visible: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface Procedure {
  id: string;
  slug: string;
  categoryId: string;
  title: LocalizedText;
  description: LocalizedText;
  eligibility: LocalizedText;
  whereToApply: LocalizedText;
  requiredDocuments: {
    ar: string[];
    fr: string[];
    en: string[];
  };
  instructions: {
    ar: string[];
    fr: string[];
    en: string[];
  };
  notes: {
    ar: string[];
    fr: string[];
    en: string[];
  };
  keywords: string[];
  fees: LocalizedText | null;
  processingTime: LocalizedText | null;
  officialSourceUrl: string;
  sourceOrganization: LocalizedText;
  verificationStatus: VerificationStatus;
  lastVerifiedAt: string | null;
  published: boolean;
  viewsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SavedProcedure {
  id: string;
  userId: string;
  procedureId: string;
  folder: string;
  createdAt: string;
}

export interface ChecklistItem {
  id: string;
  checklistId: string;
  title: string;
  completed: boolean;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Checklist {
  id: string;
  userId: string;
  procedureId: string | null;
  title: string;
  createdAt: string;
  updatedAt: string;
}

export interface ChecklistWithItems extends Checklist {
  items: ChecklistItem[];
}

export interface Reminder {
  id: string;
  userId: string;
  title: string;
  description: string;
  reminderDate: string;
  completed: boolean;
  procedureId: string | null;
  createdAt: string;
}

export interface AssistantSource {
  title: string;
  url: string;
  organization: string;
  slug?: string;
}

export interface AssistantMessage {
  id: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string;
  sources: AssistantSource[];
  mode: "ai" | "fallback";
  createdAt: string;
}

export interface AssistantConversation {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string | null;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId: string | null;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface RecentView {
  id: string;
  userId: string;
  procedureId: string;
  viewedAt: string;
}

export interface DatabaseSchema {
  users: UserProfile[];
  categories: Category[];
  procedures: Procedure[];
  savedProcedures: SavedProcedure[];
  checklists: Checklist[];
  checklistItems: ChecklistItem[];
  reminders: Reminder[];
  assistantConversations: AssistantConversation[];
  assistantMessages: AssistantMessage[];
  auditLogs: AuditLog[];
  contactMessages: ContactMessage[];
  recentViews: RecentView[];
}
