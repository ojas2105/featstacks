"use client";

import { useState } from "react";
import clsx from "clsx";
import { track } from "@/components/ConsentAndAnalytics";

const serviceOptions = ["WordPress website", "Custom plugin", "Shopify store", "React / Next.js app", "Backend / API / database", "AI integration or chatbot", "AI automation or agents", "AI instruction files (CLAUDE.md etc.)", "Security / bug fix", "SEO and speed", "Cookie consent / GDPR compliance", "CI/CD or DevOps", "Legacy code / system design", "SaaS or Python automation", "Monthly care plan", "Something else"];
const budgets = ["Under $100", "$100 – $500", "$500 – $1,500", "$1,500+", "Not sure yet"];

async function post(path: string, body: unknown) {
  const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

const label = "flex flex-col gap-2 text-sm font-medium text-soft";
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export function EnquiryPanel() {
  const [mode, setMode] = useState<"ai" | "form">("ai");
  const [f, setF] = useState({ name: "", email: "", service: serviceOptions[0], budget: "Not sure yet", message: "", company_website: "" });
  const [idea, setIdea] = useState("");
  const [brief, setBrief] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF({ ...f, [k]: e.target.value }); setError(""); };

  async function generate() {
    if (idea.trim().length < 15) return setError("Please describe your idea in a sentence or two.");
    setBusy(true); setError("");
    try { const d = await post("/api/brief", { idea }); setBrief(d.text); track("ai_brief_generated"); }
    catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }

  async function submit(source: "ai" | "form") {
    if (!f.name.trim() || !emailOk(f.email)) return setError("Please add your name and a valid email address.");
    if (source === "form" && !f.message.trim()) return setError("Please tell me a little about your project.");
    setBusy(true); setError("");
    try {
      await post("/api/enquiry", source === "ai" ? { ...f, service: "AI project brief", message: idea, brief, source: "AI project brief" } : f);
      setSent(true);
      track("enquiry_sent", { source });
    } catch (e) { setError((e as Error).message); }
    finally { setBusy(false); }
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col gap-4 py-6">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-good-bg text-2xl text-good" aria-hidden>✓</span>
        <h3 className="font-display text-[28px] text-ink">Thanks, {f.name}!</h3>
        <p className="leading-relaxed text-muted">Your enquiry is on its way. I&apos;ll reply to {f.email} within 24 hours.</p>
      </div>
    );
  }

  const tab = (on: boolean) => clsx("min-h-11 rounded-[10px] px-4 text-sm font-semibold", on ? "bg-invert text-invert-ink" : "text-soft");
  const honeypot = <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden><label>Company website<input tabIndex={-1} autoComplete="off" value={f.company_website} onChange={set("company_website")} /></label></div>;
  const contactFields = (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className={label}>Your name *<input className="field" value={f.name} onChange={set("name")} autoComplete="name" maxLength={100} /></label>
      <label className={label}>Email *<input className="field" type="email" value={f.email} onChange={set("email")} autoComplete="email" maxLength={200} /></label>
    </div>
  );

  return (
    <div className="relative">
      <div role="group" aria-label="Enquiry mode" className="mb-6 inline-flex gap-1 rounded-xl border border-line bg-bg2 p-1">
        <button type="button" aria-pressed={mode === "ai"} onClick={() => { setMode("ai"); setError(""); }} className={tab(mode === "ai")}>✦ Describe with AI</button>
        <button type="button" aria-pressed={mode === "form"} onClick={() => { setMode("form"); setError(""); }} className={tab(mode === "form")}>Fill the form</button>
      </div>
      {honeypot}
      {mode === "ai" ? (
        <div className="flex flex-col gap-4">
          <p className="leading-relaxed text-muted">Not sure how to explain it? Write your idea in your own words. AI turns it into a clear project brief that you can edit before sending.</p>
          <label className={label}>Your idea *<textarea className="field" rows={4} maxLength={2000} value={idea} onChange={(e) => { setIdea(e.target.value); setError(""); }} placeholder="e.g. I sell handmade candles and want an online store with Instagram feed and WhatsApp orders. Need it in a month." /></label>
          <div className="flex flex-wrap items-center gap-3.5">
            <button type="button" onClick={generate} disabled={busy} className="min-h-12 rounded-xl border border-accent bg-chip px-5 font-semibold text-ink disabled:opacity-60">{busy && !brief ? "AI is writing your brief…" : "✦ Generate my project brief"}</button>
            <span className="text-xs text-faint">Powered by Google Gemini</span>
          </div>
          {brief && (
            <div className="flex flex-col gap-4 border-t border-line pt-4">
              <label className={label}>Your project brief (edit anything)<textarea className="field font-mono !text-[13px] leading-relaxed" rows={12} maxLength={6000} value={brief} onChange={(e) => setBrief(e.target.value)} /></label>
              {contactFields}
              <button type="button" onClick={() => submit("ai")} disabled={busy} className="min-h-[52px] self-start rounded-xl bg-brand px-7 font-semibold text-brand-ink disabled:opacity-60">{busy ? "Sending…" : "Send brief to Ojas →"}</button>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); submit("form"); }} className="flex flex-col gap-4">
          {contactFields}
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>Service<select className="field" value={f.service} onChange={set("service")}>{serviceOptions.map((o) => <option key={o}>{o}</option>)}</select></label>
            <label className={label}>Budget<select className="field" value={f.budget} onChange={set("budget")}>{budgets.map((o) => <option key={o}>{o}</option>)}</select></label>
          </div>
          <label className={label}>Project details *<textarea className="field" rows={5} maxLength={5000} value={f.message} onChange={set("message")} placeholder="What do you need built or fixed? Any links or deadlines?" /></label>
          <button type="submit" disabled={busy} className="min-h-[52px] self-start rounded-xl bg-brand px-7 font-semibold text-brand-ink disabled:opacity-60">{busy ? "Sending…" : "Send enquiry →"}</button>
        </form>
      )}
      {error && <p role="alert" className="mt-4 text-sm text-bad">{error}</p>}
    </div>
  );
}
