import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { inquiryTopics } from "@/lib/portfolio";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  topic: z.enum(inquiryTopics),
  company: z.string().trim().max(120).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please add a short message (at least 10 characters).")
    .max(3000, "Message must be under 3,000 characters."),
  website: z.string().max(0).optional().default("")
});

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (ipRequests.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }

  // Silent honeypot drop for bots
  if (
    typeof rawBody === "object" &&
    rawBody !== null &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fieldErrors
      },
      { status: 400 }
    );
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many messages sent recently. Please wait a few minutes or email me directly." },
      { status: 429 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet (RESEND_API_KEY missing). Please reach out directly at AhmedBenelghali@protonmail.com.",
        code: "NOT_CONFIGURED"
      },
      { status: 503 }
    );
  }

  const { name, email, topic, company, message } = parsed.data;
  const toEmail = process.env.CONTACT_TO_EMAIL || "ahmedbenelghali@protonmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio · ${topic}] Message from ${name}`,
      text: [
        `Topic: ${topic}`,
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company / Org: ${company}` : null,
        "",
        "Message:",
        message
      ]
        .filter((line): line is string => line !== null)
        .join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a; max-width: 600px; margin: 0 auto;">
          <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #0284c7; margin: 0 0 8px;">
            Portfolio Contact · ${escapeHtml(topic)}
          </p>
          <h2 style="margin: 0 0 16px; font-size: 20px;">New message from ${escapeHtml(name)}</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px; font-size: 14px;">
            <tr><td style="padding: 6px 0; color: #64748b; width: 120px;">Email</td><td style="padding: 6px 0;"><strong>${escapeHtml(email)}</strong></td></tr>
            ${company ? `<tr><td style="padding: 6px 0; color: #64748b;">Organization</td><td style="padding: 6px 0;">${escapeHtml(company)}</td></tr>` : ""}
            <tr><td style="padding: 6px 0; color: #64748b;">Topic</td><td style="padding: 6px 0;">${escapeHtml(topic)}</td></tr>
          </table>
          <div style="padding: 16px; border-radius: 12px; background: #f8fafc; border: 1px solid #e2e8f0; white-space: pre-wrap; line-height: 1.6; font-size: 14px;">${escapeHtml(message)}</div>
        </div>
      `
    });

    if (error) {
      return NextResponse.json(
        {
          error: "Could not deliver the message right now. Please email me directly."
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error while sending. Please email me directly." },
      { status: 500 }
    );
  }
}
