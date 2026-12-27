"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { services } from "@/data/site";

const pages = [
  ["Home", "/", "Page"], ["Services", "/services", "Page"], ["Work & case studies", "/work", "Page"], ["Pricing & packages", "/pricing", "Page"],
  ["About & experience", "/about", "Page"], ["Blog", "/blog", "Page"], ["Contact & AI brief", "/contact", "Page"], ["Book a call", "/contact#book", "Contact"],
  ["Cost estimator", "/pricing#estimator", "Pricing"], ["FAQ", "/pricing#faq", "Pricing"], ["SureCookie case study", "/work#surecookie", "Work"],
  ["WP Cookie Consent case study", "/work#wp-cookie-consent", "Work"], ["Free compliance checker", "/services#checker", "Services"],
  ["Laws I help you comply with", "/services#compliance", "Services"], ["Tech stack", "/services#stack", "Services"], ["CI/CD pipelines", "/services#cicd", "Services"],
] as const;

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const all = useMemo(() => [...pages.map(([l, h, g]) => ({ l, h, g })), ...services.map((s) => ({ l: s.title, h: "/services", g: "Service" }))], []);
  const items = all.filter((x) => !q || x.l.toLowerCase().includes(q.toLowerCase())).slice(0, 12);

  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[12vh]" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Search the site" className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-line2 bg-surface shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
          <Search size={18} className="text-muted" aria-hidden />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to a page or service…" aria-label="Search" className="w-full bg-transparent py-2 text-text outline-none" />
          <button type="button" onClick={onClose} className="rounded-lg border border-line2 px-2.5 py-1 text-xs text-muted">Esc</button>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {items.map((it) => (
            <Link key={it.l + it.h} href={it.h} onClick={onClose} className="flex justify-between gap-3 rounded-[10px] px-3.5 py-3 text-[15px] text-text no-underline hover:bg-chip">
              <span>{it.l}</span>
              <span className="text-[13px] text-faint">{it.g}</span>
            </Link>
          ))}
          {items.length === 0 && <p className="p-4 text-sm text-muted">No results. Try &quot;Shopify&quot;, &quot;AI&quot; or &quot;pricing&quot;.</p>}
        </div>
      </div>
    </div>
  );
}
