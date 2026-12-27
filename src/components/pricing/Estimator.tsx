"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { estimatorFeatures, estimatorTypes, money } from "@/data/site";
import { OfferEnd } from "@/components/home/SlotsBadge";
import { track } from "@/components/ConsentAndAnalytics";

const chip = (on: boolean) => clsx("min-h-11 rounded-[10px] border px-3.5 text-sm font-semibold", on ? "border-accent bg-chip text-ink" : "border-line2 text-soft hover:border-accent");

export function Estimator() {
  const [type, setType] = useState(0);
  const [feats, setFeats] = useState<boolean[]>(estimatorFeatures.map(() => false));
  const [rush, setRush] = useState(false);
  let lo = estimatorTypes[type][1], hi = estimatorTypes[type][2];
  estimatorFeatures.forEach(([, p], i) => { if (feats[i]) { lo += p; hi += p; } });
  if (rush) { lo *= 1.25; hi *= 1.25; }
  return (
    <div className="flex flex-wrap gap-6">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6 rounded-[20px] border border-line bg-surface p-8">
        <fieldset>
          <legend className="mb-3 font-semibold text-ink">1. What are you building?</legend>
          <div className="flex flex-wrap gap-2">{estimatorTypes.map(([l], i) => <button key={l} type="button" aria-pressed={type === i} onClick={() => setType(i)} className={chip(type === i)}>{l}</button>)}</div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-semibold text-ink">2. Add features</legend>
          <div className="flex flex-wrap gap-2">{estimatorFeatures.map(([l, p], i) => <button key={l} type="button" aria-pressed={feats[i]} onClick={() => setFeats((f) => f.map((v, j) => (j === i ? !v : v)))} className={chip(feats[i])}>{feats[i] ? "✓" : "+"} {l} +{money(p)}</button>)}</div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-semibold text-ink">3. Timeline</legend>
          <div className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!rush} onClick={() => setRush(false)} className={chip(!rush)}>Standard</button>
            <button type="button" aria-pressed={rush} onClick={() => setRush(true)} className={chip(rush)}>Urgent (+25%)</button>
          </div>
        </fieldset>
      </div>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5 self-start rounded-[20px] bg-invert p-8 text-invert-ink" aria-live="polite">
        <p className="text-sm font-semibold opacity-75">Estimated range</p>
        <p className="text-lg line-through opacity-60">{money(lo)} – {money(hi)}</p>
        <p className="font-display text-[38px] font-bold leading-tight">{money(lo * 0.8)} – {money(hi * 0.8)}</p>
        <p className="text-sm font-semibold">With 20% launch offer · ends <OfferEnd /></p>
        <p className="text-[13px] leading-relaxed opacity-75">A rough guide, not a quote. Share your details and I&apos;ll send a fixed price within 24 hours.</p>
        <Link href="/contact" onClick={() => track("estimator_quote", { type: estimatorTypes[type][0], lo: Math.round(lo * 0.8), hi: Math.round(hi * 0.8) })} className="rounded-xl bg-brand py-4 text-center font-semibold text-brand-ink no-underline">Get my exact quote</Link>
      </div>
    </div>
  );
}
