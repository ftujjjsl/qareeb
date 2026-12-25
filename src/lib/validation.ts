import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Invalid email address").max(160),
  password: z.string().min(1, "Password is required").max(128),
});

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, "Full name is too short").max(100),
    email: z.string().trim().email("Invalid email address").max(160),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128)
      .regex(/[A-Za-z]/, "Password must include letters")
      .regex(/[0-9]/, "Password must include at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    preferredLanguage: z.enum(["ar", "fr", "en"]).default("ar"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Invalid email address").max(160),
});

export const profileUpdateSchema = z.object({
  fullName: z.string().trim().min(2).max(100).optional(),
  preferredLanguage: z.enum(["ar", "fr", "en"]).optional(),
  theme: z.enum(["light", "dark"]).optional(),
  notificationsEnabled: z.boolean().optional(),
});

export const checklistCreateSchema = z.object({
  title: z.string().trim().min(2).max(160),
  procedureId: z.string().trim().max(100).nullable().optional(),
  items: z.array(z.string().trim().min(1).max(300)).max(50).optional(),
});

export const checklistItemCreateSchema = z.object({
  title: z.string().trim().min(1).max(300),
  notes: z.string().trim().max(500).optional().default(""),
});

export const checklistItemUpdateSchema = z.object({
  title: z.string().trim().min(1).max(300).optional(),
  completed: z.boolean().optional(),
  notes: z.string().trim().max(500).optional(),
});

export const reminderCreateSchema = z.object({
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().max(600).optional().default(""),
  reminderDate: z.string().min(4).max(60),
  procedureId: z.string().trim().max(100).nullable().optional(),
});

export const reminderUpdateSchema = z.object({
  title: z.string().trim().min(2).max(160).optional(),
  description: z.string().trim().max(600).optional(),
  reminderDate: z.string().min(4).max(60).optional(),
  completed: z.boolean().optional(),
  procedureId: z.string().trim().max(100).nullable().optional(),
});

export const assistantMessageSchema = z.object({
  message: z.string().trim().min(1).max(1500),
  language: z.enum(["ar", "fr", "en"]).default("ar"),
  conversationId: z.string().trim().max(100).optional().nullable(),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(10).max(2000),
});

export const localizedTextSchema = z.object({
  ar: z.string().trim().min(1).max(2000),
  fr: z.string().trim().min(1).max(2000),
  en: z.string().trim().min(1).max(2000),
});

export const procedureCreateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens"),
  categoryId: z.string().trim().min(1),
  title: localizedTextSchema,
  description: localizedTextSchema,
  eligibility: localizedTextSchema,
  whereToApply: localizedTextSchema,
  requiredDocuments: z.object({
    ar: z.array(z.string().trim().min(1)).default([]),
    fr: z.array(z.string().trim().min(1)).default([]),
    en: z.array(z.string().trim().min(1)).default([]),
  }),
  instructions: z.object({
    ar: z.array(z.string().trim().min(1)).default([]),
    fr: z.array(z.string().trim().min(1)).default([]),
    en: z.array(z.string().trim().min(1)).default([]),
  }),
  notes: z.object({
    ar: z.array(z.string().trim().min(1)).default([]),
    fr: z.array(z.string().trim().min(1)).default([]),
    en: z.array(z.string().trim().min(1)).default([]),
  }),
  keywords: z.array(z.string().trim()).default([]),
  officialSourceUrl: z
    .string()
    .trim()
    .url()
    .refine(
      (u) => u.startsWith("https://") || u.startsWith("http://"),
      "Only http(s) URLs are allowed"
    ),
  sourceOrganization: localizedTextSchema,
  verificationStatus: z.enum(["verified", "needs_review", "unverified"]).default("needs_review"),
  lastVerifiedAt: z.string().nullable().optional(),
  published: z.boolean().default(true),
});

export const categoryCreateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/),
  name: localizedTextSchema,
  description: localizedTextSchema,
  icon: z.string().trim().min(1).max(40).default("FolderOpen"),
  visible: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(999).default(10),
});

export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
