import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";
import { site } from "@/content/site";

/**
 * Sends contact-form messages by email through Resend's HTTP API.
 * Required server-side environment variables (never exposed to the browser):
 *   RESEND_API_KEY      API key from resend.com
 *   CONTACT_TO_EMAIL    inbox that receives enquiries (e.g. hello@surfnyogabali.com)
 *   CONTACT_FROM_EMAIL  verified sender, e.g. "Surf & Yoga Canggu <website@surfnyogacanggu.com>"
 * Without them the route answers 503 and the form tells the visitor to email or WhatsApp instead.
 */

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Partial<ContactInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Bots fill hidden fields; accept silently without sending anything.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validateContact(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "validation", errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    return NextResponse.json({ ok: false, error: "not_configured", fallbackEmail: site.email }, { status: 503 });
  }

  const f = {
    name: body.name!.trim(),
    email: body.email!.trim(),
    phone: (body.phone ?? "").trim(),
    package: (body.package ?? "").trim(),
    dates: (body.dates ?? "").trim(),
    message: body.message!.trim(),
  };

  const rows = [
    ["Name", f.name],
    ["Email", f.email],
    ["Phone", f.phone || "–"],
    ["Package", f.package || "–"],
    ["Dates", f.dates || "–"],
  ];

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: f.email,
        subject: `Website enquiry from ${f.name}${f.package ? ` (${f.package})` : ""}`,
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${f.message}`,
        html: `<table>${rows.map(([k, v]) => `<tr><th align="left">${k}</th><td>${escape(v)}</td></tr>`).join("")}</table><p style="white-space:pre-wrap">${escape(f.message)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact email failed", res.status, await res.text().catch(() => ""));
      return NextResponse.json({ ok: false, error: "send_failed", fallbackEmail: site.email }, { status: 502 });
    }
  } catch (err) {
    console.error("Contact email error", err);
    return NextResponse.json({ ok: false, error: "send_failed", fallbackEmail: site.email }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
