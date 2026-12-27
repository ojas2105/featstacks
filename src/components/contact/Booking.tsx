"use client";

import { useState } from "react";
import clsx from "clsx";
import { money, sessions, site } from "@/data/site";
import { track } from "@/components/ConsentAndAnalytics";

const slots = ["10:00 AM", "12:30 PM", "3:00 PM", "6:00 PM", "8:30 PM"];

function nextDays() {
  const out: string[] = [];
  for (let k = 1; out.length < 6 && k < 14; k++) {
    const d = new Date();
    d.setDate(d.getDate() + k);
    if (d.getDay() !== 0) out.push(d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" }));
  }
  return out;
}

const chip = (on: boolean) => clsx("min-h-11 rounded-[10px] border px-3.5 text-sm font-semibold", on ? "border-accent bg-chip text-ink" : "border-line2 text-soft hover:border-accent");

export function Booking() {
  const [sel, setSel] = useState<number | null>(null);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState(-1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [days, setDays] = useState<string[]>([]);
  const s = sel === null ? null : sessions[sel];

  function pick(i: number) { setDays(nextDays()); setSel(i); setSlot(-1); setDone(false); setErr(""); track("session_open", { session: sessions[i].title }); }

  async function confirm() {
    if (!s) return;
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr("Please add your name and a valid email address.");
    if (s.isCall && slot < 0) return setErr("Please choose a time.");
    if (!s.isCall && question.trim().length < 10) return setErr("Please describe your question.");
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ session: s.title, name, email, question, when: s.isCall ? `${days[day]} ${slots[slot]}` : "" }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || "Could not send. Please email me directly.");
      setDone(true);
      track("session_requested", { session: s.title });
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sessions.map((x, i) => (
          <div key={x.title} className="card-hover flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-6">
            <div className="flex items-center justify-between gap-2.5"><span className="rounded-md bg-chip px-2.5 py-1 text-xs font-semibold text-accent">{x.kind}</span><span className="text-[13px] text-muted">{x.meta}</span></div>
            <h3 className="font-display text-[21px] font-semibold text-ink">{x.title}</h3>
            <p className="flex-grow text-sm leading-relaxed text-muted">{x.text}</p>
            <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
              <span className="font-display text-[22px] font-bold text-ink">{x.price ? money(x.price) : "Free"}</span>
              <button type="button" onClick={() => pick(i)} className="min-h-11 rounded-[10px] bg-invert px-4 text-sm font-semibold text-invert-ink">{x.isCall ? "Book" : "Ask now"}</button>
            </div>
          </div>
        ))}
      </div>
      {s && (
        <div className="mt-5 rounded-[20px] border border-accent bg-bg2 p-8">
          {done ? (
            <div role="status" className="flex flex-col gap-2.5">
              <h3 className="font-display text-[26px] text-good">{s.isCall ? "Your call is requested!" : "Question received!"}</h3>
              <p className="leading-relaxed text-soft">{s.isCall ? `${s.title} on ${days[day]} at ${slots[slot]} IST. I'll confirm by email at ${email} with a meeting link.` : `I'll reply to ${email} within 24 hours.`}{s.price ? " Payment details will follow in the confirmation email." : ""}</p>
              <button type="button" onClick={() => setSel(null)} className="mt-2 min-h-11 self-start rounded-xl border border-line2 px-5 font-semibold text-text">Done</button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3"><h3 className="font-display text-2xl text-ink">{s.title}</h3><span className="text-muted">{s.meta} · {s.price ? money(s.price) : "Free"}</span></div>
              {s.isCall && site.calLink ? (
                <p className="mb-5 text-soft">Pick a time directly in my calendar: <a href={site.calLink} target="_blank" rel="noopener">open booking calendar ↗</a></p>
              ) : s.isCall ? (
                <>
                  <p className="mb-2.5 text-sm font-semibold text-soft">Choose a day</p>
                  <div className="mb-5 flex flex-wrap gap-2">{days.map((d, i) => <button key={d} type="button" aria-pressed={day === i} onClick={() => { setDay(i); setSlot(-1); }} className={chip(day === i)}>{d}</button>)}</div>
                  <p className="mb-2.5 text-sm font-semibold text-soft">Choose a time (IST)</p>
                  <div className="mb-6 flex flex-wrap gap-2">{slots.map((t, i) => <button key={t} type="button" aria-pressed={slot === i} onClick={() => setSlot(i)} className={chip(slot === i)}>{t}</button>)}</div>
                </>
              ) : (
                <label className="mb-5 flex flex-col gap-2 text-sm font-medium text-soft">Your question *<textarea className="field" rows={4} maxLength={4000} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Describe your issue in detail. Add links or error messages if you have them." /></label>
              )}
              <div className="mb-5 grid gap-3.5 sm:grid-cols-2">
                <label className="flex flex-col gap-2 text-sm font-medium text-soft">Your name *<input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
                <label className="flex flex-col gap-2 text-sm font-medium text-soft">Email *<input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label>
              </div>
              {err && <p role="alert" className="mb-3.5 text-sm text-bad">{err}</p>}
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={confirm} disabled={busy} className="min-h-[50px] rounded-xl bg-brand px-6 font-semibold text-brand-ink disabled:opacity-60">{busy ? "Sending…" : s.isCall ? (s.price ? `Request booking · ${money(s.price)}` : "Confirm booking") : `Send question · ${money(s.price)}`}</button>
                <button type="button" onClick={() => setSel(null)} className="min-h-[50px] rounded-xl border border-line2 px-5 font-semibold text-text">Cancel</button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
