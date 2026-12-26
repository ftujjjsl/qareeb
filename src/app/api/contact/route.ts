import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import nodemailer from "nodemailer";
import { readDb, writeDb } from "@/lib/store";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";

const RECIPIENT_EMAIL = process.env.CONTACT_TO_EMAIL || "saidloulid331@gmail.com";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`contact:${ip}`, 5, 60_000).allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();

    // Basic spam protection: honeypot field must be empty
    if (typeof body?.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Spam check triggered." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check your inputs and try again.",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const gmailUser = process.env.GMAIL_USER || RECIPIENT_EMAIL;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

    if (!gmailAppPassword) {
      return NextResponse.json(
        {
          error:
            "Email delivery is not configured on the server yet (missing GMAIL_APP_PASSWORD). Your message was not sent.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const { name, email, subject, message } = parsed.data;

    await transporter.sendMail({
      from: `"Adam Loulid Portfolio" <${gmailUser}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `[Portfolio Contact] ${subject}`,
      text: `New message from ${name} (${email})\n\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
          <p><strong>Full Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email Address:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #ddd;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    const db = readDb();
    const msg = {
      id: `msg-${crypto.randomUUID()}`,
      name,
      email,
      subject,
      message,
      createdAt: new Date().toISOString(),
    };
    db.contactMessages.unshift(msg);
    writeDb(db);

    return NextResponse.json(
      {
        ok: true,
        id: msg.id,
        message: "Your message has been delivered successfully.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact email delivery error:", err);
    return NextResponse.json(
      {
        error:
          "Failed to send email through Gmail SMTP. Please verify server email credentials.",
      },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
