import { NextResponse } from "next/server";
import { validateAppointment } from "@/lib/validation";
import { business } from "@/config/business";

/**
 * Receives appointment *requests*. Nothing here books a slot: the clinic
 * receives the request and calls the patient to confirm.
 *
 * Delivery (configure at least one, see .env.example):
 *   - Email through Resend: RESEND_API_KEY, APPOINTMENT_TO_EMAIL, APPOINTMENT_FROM_EMAIL
 *   - Any webhook (Google Apps Script, Zapier, Make, Slack…): APPOINTMENT_WEBHOOK_URL
 * With neither configured the route answers 503 and the form shows the
 * call / WhatsApp fallback instead of pretending the request was sent.
 */

export const runtime = "nodejs";

const MAX_BODY_BYTES = 8_000;
const MIN_FILL_MS = 3_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

// Best-effort, per-instance limiter. Use your host's firewall or an edge rate
// limiter for stronger protection on a busy site.
const recentRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const hits = (recentRequests.get(ip) || []).filter((time) => now - time < RATE_WINDOW_MS);
  hits.push(now);
  recentRequests.set(ip, hits);
  if (recentRequests.size > 5_000) recentRequests.clear();
  return hits.length > RATE_MAX;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function summarise(data) {
  return [
    ["Name", data.name],
    ["Phone", data.phone],
    ["Email", data.email || "—"],
    ["Preferred date", data.date],
    ["Interested in", data.service],
    ["Contact by", data.contactMethod],
    ["Message", data.message || "—"],
  ];
}

async function sendEmail(data) {
  const { RESEND_API_KEY, APPOINTMENT_TO_EMAIL, APPOINTMENT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !APPOINTMENT_TO_EMAIL || !APPOINTMENT_FROM_EMAIL) return null;

  const rows = summarise(data)
    .map(([label, value]) => `<tr><td style="padding:4px 12px 4px 0;color:#5b625f">${label}</td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`)
    .join("");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: APPOINTMENT_FROM_EMAIL,
      to: APPOINTMENT_TO_EMAIL.split(",").map((address) => address.trim()),
      reply_to: data.email || undefined,
      subject: `Appointment request: ${data.name} (${data.date})`,
      html: `<p>New appointment request from the ${escapeHtml(business.name)} website. Please call the patient to confirm.</p><table>${rows}</table>`,
      text: summarise(data).map(([label, value]) => `${label}: ${value}`).join("\n"),
    }),
  });
  return response.ok;
}

async function sendWebhook(data) {
  const url = process.env.APPOINTMENT_WEBHOOK_URL;
  if (!url) return null;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "appointment_request", receivedAt: new Date().toISOString(), ...data }),
  });
  return response.ok;
}

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, code: "too_large" }, { status: 413 });
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  // Spam checks: a hidden field people never fill, and a minimum fill time.
  // Bots get a quiet success so they don't learn what tripped them.
  const filledTooFast = typeof body.startedAt !== "number" || Date.now() - body.startedAt < MIN_FILL_MS;
  if (body.website || filledTooFast) {
    return NextResponse.json({ ok: true });
  }

  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  const { valid, errors, data } = validateAppointment(body);
  if (!valid) {
    return NextResponse.json({ ok: false, code: "invalid", errors }, { status: 422 });
  }

  try {
    const results = await Promise.all([sendEmail(data), sendWebhook(data)]);
    const attempted = results.filter((result) => result !== null);
    if (attempted.length === 0) {
      return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
    }
    if (!attempted.some(Boolean)) {
      return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Appointment delivery failed:", error);
    return NextResponse.json({ ok: false, code: "delivery_failed" }, { status: 502 });
  }
}
