import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { requireUser } from "@/lib/auth";
import { isAiConfigured, readDb, writeDb } from "@/lib/store";
import { assistantMessageSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { AssistantSource, Language } from "@/lib/types";

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

function buildLocalFallbackReply(message: string, lang: Language) {
  const db = readDb();
  const qNorm = normalize(message);
  const terms = qNorm
    .split(/[\s؟?,،.!]+/)
    .filter((t) => t.length >= 2);

  const scored = db.procedures
    .filter((p) => p.published)
    .map((p) => {
      const text = normalize(
        [
          p.title.ar,
          p.title.fr,
          p.title.en,
          p.description.ar,
          p.description.fr,
          p.description.en,
          ...p.keywords,
        ].join(" ")
      );
      let score = 0;
      for (const t of terms) {
        if (text.includes(t)) score += 1;
      }
      return { proc: p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const sources: AssistantSource[] = scored.map(({ proc }) => ({
    title: proc.title[lang],
    url: proc.officialSourceUrl,
    organization: proc.sourceOrganization[lang],
    slug: proc.slug,
  }));

  if (scored.length === 0) {
    const noMatch: Record<Language, string> = {
      ar: "وضع البحث المحلي (بدون مفتاح AI مهيأ): لم أجد إجراءً مطابقاً تماماً لسؤالك في الدليل الحالي. جرّب كلمات مثل: البطاقة الوطنية، جواز السفر، عقد الازدياد، التسجيل المدرسي، شهادة مدرسية، المنحة، أنابيك، أو إحداث مقاولة. كما يمكنك الرجوع مباشرة إلى البوابة الرسمية service-public.ma.",
      fr: "Mode recherche locale (aucune clé IA configurée) : aucune procédure correspondante n'a été trouvée. Essayez des mots-clés comme : CNIE, passeport, acte de naissance, inscription scolaire, bourse, ANAPEC ou création d'entreprise. Vous pouvez aussi consulter service-public.ma.",
      en: "Local search fallback (no AI_API_KEY configured): I couldn't find an exact matching procedure in the current directory. Try keywords like: CNIE, passport, birth certificate, school registration, scholarship, ANAPEC, or business. You can also check service-public.ma directly.",
    };
    return {
      content: noMatch[lang],
      sources: [
        {
          title: "service-public.ma",
          url: "https://www.service-public.ma",
          organization:
            lang === "ar"
              ? "البوابة الوطنية للخدمات العمومية"
              : lang === "fr"
              ? "Portail national des services publics"
              : "National Public Services Portal",
        },
      ],
    };
  }

  const top = scored[0].proc;
  const docs = top.requiredDocuments[lang].map((d) => `• ${d}`).join("\n");
  const steps = top.instructions[lang]
    .slice(0, 4)
    .map((s, idx) => `${idx + 1}. ${s}`)
    .join("\n");

  const replies: Record<Language, string> = {
    ar: `ملاحظة: مزوّد الذكاء الاصطناعي الخارجي غير مهيأ حالياً (AI_API_KEY غير مضبوط). هذه نتيجة بحث محلي مباشر من دليل QAREEB:\n\n**${top.title.ar}**\n${top.description.ar}\n\nالوثائق/المعطيات المشار إليها:\n${docs}\n\nالخطوات العامة:\n${steps}\n\nملاحظة دقة: يُرجى دائماً التحقق من التفاصيل والرسوم المحدثة عبر المصدر الرسمي أدناه.`,
    fr: `Note : aucun fournisseur IA externe n'est configuré (AI_API_KEY manquant). Voici un résultat de recherche locale dans le répertoire QAREEB :\n\n**${top.title.fr}**\n${top.description.fr}\n\nPièces/informations mentionnées :\n${docs}\n\nÉtapes générales :\n${steps}\n\nVérification : confirmez toujours les exigences et frais actuels sur la source officielle ci-dessous.`,
    en: `Note: No external AI provider is configured (AI_API_KEY is unset). Here is a direct local lookup from the QAREEB directory:\n\n**${top.title.en}**\n${top.description.en}\n\nReferenced documents/info:\n${docs}\n\nGeneral steps:\n${steps}\n\nAccuracy note: Always confirm current requirements and fees on the official source below.`,
  };

  return { content: replies[lang], sources };
}

export async function GET() {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const conversations = db.assistantConversations.filter(
    (c) => c.userId === user.id
  );
  const convId = conversations[0]?.id || null;
  const messages = convId
    ? db.assistantMessages.filter((m) => m.conversationId === convId)
    : [];

  return NextResponse.json({
    aiConfigured: isAiConfigured(),
    conversationId: convId,
    messages,
  });
}

export async function DELETE() {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDb();
  const convIds = db.assistantConversations
    .filter((c) => c.userId === user.id)
    .map((c) => c.id);
  db.assistantConversations = db.assistantConversations.filter(
    (c) => c.userId !== user.id
  );
  db.assistantMessages = db.assistantMessages.filter(
    (m) => !convIds.includes(m.conversationId)
  );
  writeDb(db);
  return NextResponse.json({ ok: true });
}

export async function POST(req: NextRequest) {
  const user = await requireUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!checkRateLimit(`ai:${user.id}`, 20, 60_000).allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a minute." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = assistantMessageSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Message validation failed." },
        { status: 400 }
      );
    }

    const { message, language } = parsed.data;
    const db = readDb();
    const now = new Date().toISOString();

    let conv = db.assistantConversations.find((c) => c.userId === user.id);
    if (!conv) {
      conv = {
        id: `conv-${crypto.randomUUID()}`,
        userId: user.id,
        title: message.slice(0, 50),
        createdAt: now,
      };
      db.assistantConversations.unshift(conv);
    }

    const userMsg = {
      id: `amsg-${crypto.randomUUID()}`,
      conversationId: conv.id,
      role: "user" as const,
      content: message,
      sources: [] as AssistantSource[],
      mode: (isAiConfigured() ? "ai" : "fallback") as "ai" | "fallback",
      createdAt: now,
    };
    db.assistantMessages.push(userMsg);

    let replyContent = "";
    let sources: AssistantSource[] = [];
    let mode: "ai" | "fallback" = "fallback";

    if (isAiConfigured()) {
      const apiKey = process.env.AI_API_KEY!;
      const model = process.env.AI_MODEL || "gpt-4o-mini";
      const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(
        /\/$/,
        ""
      );

      const fallbackContext = buildLocalFallbackReply(message, language);
      sources = fallbackContext.sources;

      const systemPrompt =
        "You are QAREEB AI, an independent assistant helping people in Morocco understand administrative procedures in Arabic, Moroccan Darija, French, or English. Never invent fees, office addresses, legal conditions, or fake URLs. Never claim to represent a government institution. Clarify when information may change and direct users to official portals such as service-public.ma, cnie.ma, passeport.ma, or watiqa.ma.";

      try {
        const res = await fetch(`${baseUrl}/chat/completions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: message },
            ],
            temperature: 0.3,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const text = data?.choices?.[0]?.message?.content;
          if (typeof text === "string" && text.trim()) {
            replyContent = text.trim();
            mode = "ai";
          } else {
            replyContent = fallbackContext.content;
            mode = "fallback";
          }
        } else {
          replyContent = fallbackContext.content;
          mode = "fallback";
        }
      } catch {
        replyContent = fallbackContext.content;
        mode = "fallback";
      }
    } else {
      const fb = buildLocalFallbackReply(message, language);
      replyContent = fb.content;
      sources = fb.sources;
      mode = "fallback";
    }

    const assistantMsg = {
      id: `amsg-${crypto.randomUUID()}`,
      conversationId: conv.id,
      role: "assistant" as const,
      content: replyContent,
      sources,
      mode,
      createdAt: new Date().toISOString(),
    };
    db.assistantMessages.push(assistantMsg);
    writeDb(db);

    return NextResponse.json({
      aiConfigured: isAiConfigured(),
      conversationId: conv.id,
      userMessage: userMsg,
      assistantMessage: assistantMsg,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
