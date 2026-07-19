import { NextResponse } from "next/server";

const recipientEmail = process.env.CONTACT_TO_EMAIL ?? "benitdev@gmail.com";
const fromEmail = process.env.RESEND_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

// Per-instance in-memory limiter (resets on redeploy; fine for portfolio traffic).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_MAP_PRUNE_THRESHOLD = 1000;
const HEADER_TEXT_MAX_LENGTH = 100;
const RESEND_TIMEOUT_MS = 8_000;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  company?: unknown;
};

type RateWindow = { count: number; windowStart: number };
const rateWindows = new Map<string, RateWindow>();

function asText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function sanitizeHeaderText(value: string) {
  // Header fields must be single-line: strip control chars, collapse whitespace.
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, HEADER_TEXT_MAX_LENGTH);
}

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(key: string, now: number): boolean {
  if (rateWindows.size > RATE_MAP_PRUNE_THRESHOLD) {
    for (const [k, v] of rateWindows) {
      if (now - v.windowStart >= RATE_LIMIT_WINDOW_MS) rateWindows.delete(k);
    }
  }
  const entry = rateWindows.get(key);
  if (!entry || now - entry.windowStart >= RATE_LIMIT_WINDOW_MS) {
    rateWindows.set(key, { count: 1, windowStart: now });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) return true;
  rateWindows.set(key, { ...entry, count: entry.count + 1 });
  return false;
}

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request), Date.now())) {
    return NextResponse.json(
      { message: "Too many messages. Please try again later." },
      { status: 429 },
    );
  }

  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ message: "Invalid request payload." }, { status: 400 });
  }

  const name = asText(payload.name);
  const email = asText(payload.email).toLowerCase();
  const message = asText(payload.message);
  const company = asText(payload.company);

  if (company) {
    return NextResponse.json({ message: "Message received." });
  }

  if (name.length < 2) {
    return NextResponse.json({ message: "Please enter your name." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  if (message.length < 10) {
    return NextResponse.json({ message: "Please include a short project brief." }, { status: 400 });
  }

  if (message.length > 4000) {
    return NextResponse.json({ message: "Message is too long. Please keep it under 4000 characters." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("Contact form disabled: missing Resend API key configuration.");
    return NextResponse.json(
      { message: "The contact form is temporarily unavailable. Please email me directly." },
      { status: 503 },
    );
  }

  const headerName = sanitizeHeaderText(name);
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

  let response: Response;

  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        subject: `Portfolio inquiry from ${headerName}`,
        reply_to: email,
        text: `Name: ${headerName}\nEmail: ${email}\n\n${message}`,
        html: `
          <div style="font-family:Inter,Arial,sans-serif;color:#0f172a;line-height:1.6">
            <p style="margin:0 0 12px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#0891b2">Portfolio inquiry</p>
            <h1 style="margin:0 0 20px;font-size:24px;color:#020617">New message from ${safeName}</h1>
            <table style="width:100%;max-width:560px;border-collapse:collapse;margin-bottom:20px">
              <tr>
                <td style="padding:8px 0;color:#64748b;width:90px">Name</td>
                <td style="padding:8px 0;color:#020617;font-weight:600">${safeName}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#64748b">Email</td>
                <td style="padding:8px 0;color:#020617;font-weight:600">${safeEmail}</td>
              </tr>
            </table>
            <div style="max-width:640px;padding:18px;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc">
              ${safeMessage}
            </div>
          </div>
        `,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
  } catch (error) {
    const isAbortError = error instanceof DOMException && error.name === "AbortError";
    console.error("Resend contact email transport failed:", { isAbortError });
    return NextResponse.json(
      { message: "Unable to send message right now. Please email me directly." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error("Resend contact email failed:", { status: response.status });
    return NextResponse.json({ message: "Unable to send message right now. Please email me directly." }, { status: 502 });
  }

  return NextResponse.json({ message: "Message sent. I'll reply within two business days." });
}
