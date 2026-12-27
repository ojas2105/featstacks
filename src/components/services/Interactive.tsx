"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { metrics, services, serviceTabs } from "@/data/site";

export function ServiceExplorer() {
  const [tab, setTab] = useState<(typeof serviceTabs)[number]["id"]>("all");
  const list = services.filter((s) => tab === "all" || s.cat === tab);
  return (
    <>
      <div role="tablist" aria-label="Filter services" className="mb-8 flex flex-wrap gap-2">
        {serviceTabs.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={clsx("min-h-11 rounded-full border px-4 text-sm font-semibold", tab === t.id ? "border-invert bg-invert text-invert-ink" : "border-line2 text-soft hover:border-accent")}>
            {t.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} services shown</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <div key={s.title} className="card-hover flex flex-col gap-3 rounded-[18px] border border-line bg-surface p-7">
            <span className="self-start rounded-lg bg-chip px-2.5 py-1.5 font-mono text-[13px] text-accent">{s.cat}</span>
            <h3 className="font-display text-[22px] font-semibold text-ink">{s.title}</h3>
            <p className="flex-grow text-[15px] leading-relaxed text-muted">{s.text}</p>
            <p className="text-[13px] leading-relaxed text-soft">{s.items}</p>
            <Link href="/contact" className="text-sm font-semibold" data-track={`service_${s.title}`}>Ask about this →</Link>
          </div>
        ))}
      </div>
    </>
  );
}

export function ScoreRings() {
  const [active, setActive] = useState(0);
  const m = metrics[active];
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={active === i} onClick={() => setActive(i)} className={clsx("card-hover flex flex-col items-center gap-2.5 rounded-[18px] border px-5 py-7", active === i ? "border-accent bg-surface2" : "border-line bg-surface")}>
            <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden>
              <circle cx="66" cy="66" r="52" fill="none" stroke="var(--good-bg)" strokeWidth="10" />
              <circle className="animate-draw" cx="66" cy="66" r="52" fill="none" stroke="var(--good)" strokeWidth="10" strokeLinecap="round" strokeDasharray="326.7" strokeDashoffset={326.7 * (1 - x.score / 100)} transform="rotate(-90 66 66)" />
              <text x="66" y="77" textAnchor="middle" fill="var(--ink)" fontSize="32" fontWeight="700" fontFamily="Space Grotesk Variable, sans-serif">{x.label}</text>
            </svg>
            <span className="font-display text-[19px] font-semibold text-ink">{x.name}</span>
            <span className="text-[13px] text-muted">{x.hint}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-[18px] border border-line2 bg-surface p-7">
        <h3 className="mb-4 font-display text-xl text-ink">What I check for {m.name}</h3>
        <ul className="grid gap-x-8 gap-y-2.5 md:grid-cols-2 lg:grid-cols-3">
          {m.checks.map((c) => <li key={c} className="flex gap-2.5 text-[15px] text-soft"><span className="font-bold text-good" aria-hidden>✓</span>{c}</li>)}
        </ul>
      </div>
    </>
  );
}

const before = ["Heavy, unoptimised images", "Render-blocking scripts and plugins", "No caching or CDN", "Missing SEO tags and sitemap", "Layout jumps while loading", "No cookie consent or privacy pages"];
const after = ["WebP/AVIF images with lazy loading", "Deferred, minified scripts", "Page caching and a global CDN", "Technical SEO and schema in place", "Stable layout (good CLS)", "GDPR-ready consent and legal pages"];

export function BeforeAfter() {
  const [v, setV] = useState(50);
  return (
    <div className="mt-4 rounded-[20px] border border-line bg-surface p-7">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-display text-2xl font-semibold text-ink">How I make your website better</p>
          <p className="text-sm text-muted">Drag the slider to see a typical website before and after my optimisation.</p>
        </div>
        <span className="text-xs text-faint">Illustration</span>
      </div>
      <div className="relative h-[340px] overflow-hidden rounded-2xl border border-line">
        <div className="absolute inset-0 flex items-center justify-end bg-[#0f2414] px-[6%]">
          <div className="max-w-[360px]">
            <p className="text-[13px] font-bold tracking-wider text-[#b8f26a]">AFTER MY WORK</p>
            <p className="mb-3 mt-1 font-display text-[44px] font-bold text-white">90+ <span className="text-lg font-medium text-[#c8f27a]">PageSpeed target</span></p>
            <ul className="flex flex-col gap-1.5 text-sm text-[#d3e8c0]">{after.map((t) => <li key={t}>✓ {t}</li>)}</ul>
          </div>
        </div>
        <div className="absolute inset-0 flex items-center bg-[#241414] px-[6%]" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
          <div className="max-w-[360px]">
            <p className="text-[13px] font-bold tracking-wider text-[#ff9a8a]">BEFORE</p>
            <p className="mb-3 mt-1 font-display text-[44px] font-bold text-white">Slow <span className="text-lg font-medium text-[#ffb4a8]">and losing visitors</span></p>
            <ul className="flex flex-col gap-1.5 text-sm text-[#f0cfca]">{before.map((t) => <li key={t}>✕ {t}</li>)}</ul>
          </div>
        </div>
        <div aria-hidden className="absolute bottom-0 top-0 -ml-px w-[3px] bg-white" style={{ left: `${v}%` }} />
      </div>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Compare a website before and after optimisation" className="mt-4 w-full accent-[var(--good)]" />
    </div>
  );
}

export function ComplianceChecker() {
  const [url, setUrl] = useState("");
  const [host, setHost] = useState("");
  const run = () => {
    const h = url.trim().replace(/^https?:\/\//, "").split("/")[0];
    if (h.length > 3) setHost(h);
  };
  const rows: [string, "pass" | "check" | "risk"][] = [["HTTPS enabled", "pass"], ["Cookie banner shown", "check"], ["Scripts blocked before consent", "risk"], ["Google Consent Mode v2", "check"], ["Privacy & cookie policy pages", "check"], ["Consent records stored", "risk"]];
  const tone = { pass: ["text-good", "✓ Pass"], check: ["text-warn", "! Check"], risk: ["text-bad", "✕ Risk"] } as const;
  return (
    <div className="flex flex-wrap gap-8 rounded-3xl border border-line2 bg-surface p-8 md:p-10">
      <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3.5">
        <span className="self-start rounded-md bg-lime px-2 py-1 text-xs font-bold text-lime-ink">FREE TOOL</span>
        <h2 className="font-display text-4xl font-bold tracking-tight text-ink">Is your website GDPR-compliant?</h2>
        <p className="leading-relaxed text-muted">Enter your website address for a quick cookie and privacy check. Get a free report and a fix plan.</p>
        <form onSubmit={(e) => { e.preventDefault(); run(); }} className="flex flex-wrap gap-2.5">
          <input className="field min-w-[220px] flex-1" type="url" value={url} onChange={(e) => { setUrl(e.target.value); setHost(""); }} placeholder="https://your-site.com" aria-label="Website address" required />
          <button type="submit" data-track="compliance_check" className="min-h-[50px] rounded-xl bg-brand px-6 font-semibold text-brand-ink">Check my site</button>
        </form>
        <p className="text-[13px] text-faint">For a full scan of every cookie, use <a href="https://library.surecookie.com">library.surecookie.com</a>, the scanner I helped build.</p>
      </div>
      <div className="min-w-0 flex-[1_1_380px] rounded-2xl border border-line bg-bg2 p-6" aria-live="polite">
        {host ? (
          <>
            <p className="text-[13px] text-muted">Example report for</p>
            <p className="mb-4 font-display text-xl text-ink">{host}</p>
            <ul className="flex flex-col gap-2.5 text-sm">
              {rows.map(([l, t]) => <li key={l} className="flex justify-between gap-3 text-soft">{l}<span className={clsx("font-semibold", tone[t][0])}>{tone[t][1]}</span></li>)}
            </ul>
            <p className="mb-3 mt-4 text-xs text-faint">Preview of the report layout. I&apos;ll run a real scan of your site and send the full report for free.</p>
            <Link href="/contact" className="block rounded-[10px] bg-invert py-3 text-center font-semibold text-invert-ink no-underline">Get my free fix plan</Link>
          </>
        ) : (
          <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2.5 text-center"><span className="text-3xl" aria-hidden>🛡</span><p className="text-muted">Your report appears here.</p></div>
        )}
      </div>
    </div>
  );
}
