import "server-only";

const hits = new Map<string, number[]>();

export function clientIp(req: Request) {
  return (req.headers.get("x-forwarded-for") || req.headers.get("x-nf-client-connection-ip") || "unknown").split(",")[0].trim();
}

// Per warm instance only; serverless cold starts reset it. Swap for Upstash Redis when traffic grows.
export function rateLimited(req: Request, key: string, limit: number, windowMs = 10 * 60 * 1000) {
  const id = key + ":" + clientIp(req);
  const now = Date.now();
  const list = (hits.get(id) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(id, list);
  return list.length > limit;
}

export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  const allowed = [process.env.NEXT_PUBLIC_SITE_URL, ...(process.env.ALLOWED_ORIGINS || "").split(",")].map((s) => s?.trim()).filter(Boolean);
  const host = req.headers.get("host");
  return allowed.includes(origin) || (!!host && new URL(origin).host === host);
}

export const clean = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
export const isEmail = (v: string) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/.test(v);
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const json = (body: unknown, status = 200) => Response.json(body, { status });

const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export async function gemini(opts: { system: string; contents: { role: "user" | "model"; text: string }[]; schema?: object; maxTokens?: number; temperature?: number }) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new GeminiError(500, "AI is not configured yet.");
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: opts.system }] },
      contents: opts.contents.map((c) => ({ role: c.role, parts: [{ text: c.text }] })),
      generationConfig: {
        temperature: opts.temperature ?? 0.4,
        maxOutputTokens: opts.maxTokens ?? 1024,
        ...(opts.schema ? { responseMimeType: "application/json", responseSchema: opts.schema } : {}),
      },
    }),
    signal: AbortSignal.timeout(20000),
  });
  if (r.status === 429) throw new GeminiError(429, "The AI is busy right now. Please try again shortly, or use the contact form.");
  if (!r.ok) {
    console.error("Gemini error", r.status, await r.text());
    throw new GeminiError(502, "The AI could not answer right now. Please use the contact form.");
  }
  const data = await r.json();
  return (data?.candidates?.[0]?.content?.parts || []).map((p: { text?: string }) => p.text || "").join("");
}

export class GeminiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export async function sendEmail(opts: { subject: string; html: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.TO_EMAIL;
  if (!key || !to) throw new Error("Email is not configured");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FROM_EMAIL || "FeatStacks <onboarding@resend.dev>",
      to: [to],
      reply_to: opts.replyTo,
      subject: opts.subject.slice(0, 150),
      html: opts.html,
      text: opts.text,
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) {
    console.error("Resend error", r.status, await r.text());
    throw new Error("Email send failed");
  }
}

export function emailLayout(title: string, rows: [string, string][], blocks: [string, string][]) {
  const tr = rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666">${esc(k)}</td><td style="padding:6px 0"><strong>${esc(v)}</strong></td></tr>`).join("");
  const bl = blocks.filter(([, v]) => v).map(([k, v]) => `<h3 style="margin:16px 0 6px">${esc(k)}</h3><pre style="white-space:pre-wrap;background:#f5f6f8;padding:14px;border-radius:8px;font:13px/1.6 ui-monospace,monospace">${esc(v)}</pre>`).join("");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#111;max-width:640px"><h2 style="margin:0 0 12px">${esc(title)}</h2><table style="border-collapse:collapse">${tr}</table>${bl}<p style="color:#888;font-size:12px;margin-top:20px">Reply to this email to answer directly.</p></div>`;
  const text = `${title}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${blocks.filter(([, v]) => v).map(([k, v]) => `${k}:\n${v}`).join("\n\n")}`;
  return { html, text };
}
