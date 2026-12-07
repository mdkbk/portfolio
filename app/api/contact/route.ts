import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";

const schema = z.object({
  name: z.string().trim().min(1, "Add your name").max(100),
  email: z.email("That email doesn't look right").max(200),
  message: z.string().trim().min(10, "Say a bit more (10+ characters)").max(4000),
  // Honeypot: real people never see this field, bots fill it in.
  company: z.string().max(0).optional().default(""),
});

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: NextRequest) {
  // Only accept same-origin JSON posts.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ error: "Requests from other sites aren't accepted." }, { status: 403 });
  }
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Send the form as JSON." }, { status: 415 });
  }
  const raw = await req.text();
  if (raw.length > 10_000) {
    return NextResponse.json({ error: "That message is too long." }, { status: 413 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limited = rateLimit(ip);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many messages from you just now. Try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "The form data couldn't be read." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    // Honeypot tripped: pretend it worked so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "company")) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check the form and try again." }, { status: 400 });
  }

  const { name, email, message } = parsed.data;
  const key = process.env.RESEND_API_KEY;

  if (!key) {
    console.info("[contact] RESEND_API_KEY not set. Message received but not emailed:", { from: name, length: message.length });
    return NextResponse.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `Portfolio message from ${name.slice(0, 60)}`,
      html: `<p><b>${escapeHtml(name)}</b> &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend failed with status", res.status);
    return NextResponse.json({ error: "Your message didn't send. Try again in a minute, or reach me on LinkedIn." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
