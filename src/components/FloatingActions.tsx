"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { site } from "@/data/site";

type Msg = { role: "user" | "assistant"; text: string };

const starters = ["What services do you offer?", "How much does a business website cost?", "Can you make my site GDPR-compliant?", "Can you add AI to my website?"];

export function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: "Hi! I'm the FeatStacks assistant. Ask me about services, pricing, timelines or how to get started." }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  async function send(text: string) {
    const t = text.trim();
    if (!t || busy) return;
    const next = [...msgs, { role: "user" as const, text: t }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-10) }) });
      const data = await r.json().catch(() => ({}));
      setMsgs((m) => [...m, { role: "assistant", text: r.ok ? data.reply : data.error || "Sorry, I couldn't answer that. Please use the contact form or email " + site.email + "." }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", text: "I'm offline right now. Please email " + site.email + "." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        <Link href="/contact" data-track="floating_hire" className="flex items-center gap-2.5 rounded-full bg-lime px-5 py-3.5 text-[15px] font-bold text-lime-ink no-underline shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
          <span className="h-2 w-2 animate-pulse-dot rounded-full bg-lime-ink" aria-hidden /> Hire me
        </Link>
        <button type="button" onClick={() => setOpen((o) => !o)} data-track="chat_toggle" className="grid h-14 w-14 place-items-center rounded-full bg-brand text-brand-ink shadow-[0_10px_30px_rgba(0,0,0,0.45)]" aria-label={open ? "Close chat" : "Chat with Ojas's assistant"} aria-expanded={open}>
          {open ? <X aria-hidden /> : <MessageCircle aria-hidden />}
        </button>
      </div>
      {open && (
        <div role="dialog" aria-label="Chat with Ojas's assistant" className="fixed bottom-24 right-6 z-50 flex h-[min(560px,70vh)] w-[min(380px,calc(100vw-48px))] flex-col overflow-hidden rounded-2xl border border-line2 bg-surface shadow-2xl">
          <div className="flex items-center gap-3 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-good" aria-hidden />
            <div>
              <p className="font-display font-semibold text-ink">Ask about my services</p>
              <p className="text-xs text-faint">AI assistant · replies instantly</p>
            </div>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "ml-8 rounded-2xl rounded-br-sm bg-brand px-3.5 py-2.5 text-sm text-brand-ink" : "mr-8 whitespace-pre-line rounded-2xl rounded-bl-sm bg-surface2 px-3.5 py-2.5 text-sm leading-relaxed text-text"}>
                {m.text}
              </div>
            ))}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {starters.map((s) => <button key={s} type="button" onClick={() => send(s)} className="rounded-full border border-line2 px-3 py-1.5 text-xs text-soft hover:border-accent">{s}</button>)}
              </div>
            )}
            {busy && <p className="text-xs text-accent">Typing…</p>}
            <div ref={end} />
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-line p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Type your question…" aria-label="Your message" className="field !py-2.5" />
            <button type="submit" disabled={busy} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand text-brand-ink disabled:opacity-60" aria-label="Send"><Send size={17} aria-hidden /></button>
          </form>
          <p className="border-t border-line px-4 py-2 text-[11px] text-faint">AI answers can be wrong. For quotes, use the <Link href="/contact" onClick={() => setOpen(false)}>contact form</Link>.</p>
        </div>
      )}
    </>
  );
}
