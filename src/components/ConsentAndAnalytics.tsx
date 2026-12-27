"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

type Consent = { analytics: boolean; marketing: boolean; at: string };
export const CONSENT_KEY = "ojas-consent-v1";
const KEY = CONSENT_KEY;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://eu.i.posthog.com";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    posthog?: { capture: (e: string, p?: Record<string, unknown>) => void; init: (k: string, o: Record<string, unknown>) => void; opt_out_capturing?: () => void };
  }
}

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };
const readRaw = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

function save(c: Consent) {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch {}
  window.gtag?.("consent", "update", {
    analytics_storage: c.analytics ? "granted" : "denied",
    ad_storage: c.marketing ? "granted" : "denied",
    ad_user_data: c.marketing ? "granted" : "denied",
    ad_personalization: c.marketing ? "granted" : "denied",
  });
  if (!c.analytics) window.posthog?.opt_out_capturing?.();
  listeners.forEach((l) => l());
}

export function track(event: string, props?: Record<string, unknown>) {
  window.posthog?.capture(event, props);
  window.gtag?.("event", event, props);
}


export function ConsentAndAnalytics() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "server");
  const consent: Consent | null = raw && raw !== "server" ? JSON.parse(raw) : null;
  const [forceOpen, setForceOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  const open = raw !== "server" && (forceOpen || !consent);

  const reopen = useCallback(() => {
    setAnalytics(consent?.analytics ?? true);
    setMarketing(consent?.marketing ?? false);
    setCustom(true);
    setForceOpen(true);
  }, [consent]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-cookie-settings]")) reopen();
      const tracked = t.closest<HTMLElement>("[data-track]");
      if (tracked) track("cta_click", { cta: tracked.dataset.track, path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reopen]);

  const decide = (c: Omit<Consent, "at">) => { save({ ...c, at: new Date().toISOString() }); setForceOpen(false); setCustom(false); };

  return (
    <>
      {GA_ID && consent?.analytics && <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" onLoad={() => { window.gtag?.("js", new Date()); window.gtag?.("config", GA_ID, { anonymize_ip: true }); }} />}
      {POSTHOG_KEY && consent?.analytics && (
        <Script id="posthog" strategy="afterInteractive">{`!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register identify reset opt_out_capturing opt_in_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);posthog.init('${POSTHOG_KEY}',{api_host:'${POSTHOG_HOST}',person_profiles:'identified_only',ip:false,persistence:'localStorage'});`}</Script>
      )}
      {open && (
        <div role="dialog" aria-label="Cookie preferences" className="fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-[640px] rounded-2xl border border-line2 bg-surface p-6 shadow-2xl">
          <p className="font-display text-lg font-semibold text-ink">Your privacy, your choice</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            I use cookies to understand which pages help visitors and to improve this site. Nothing non-essential runs until you agree. <Link href="/privacy">Privacy policy</Link>
          </p>
          {custom && (
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <label className="flex items-center justify-between gap-4 text-soft"><span><strong className="text-ink">Essential</strong> · always on, needed for the site to work</span><input type="checkbox" checked disabled /></label>
              <label className="flex items-center justify-between gap-4 text-soft"><span><strong className="text-ink">Analytics</strong> · anonymous visit and click stats</span><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /></label>
              <label className="flex items-center justify-between gap-4 text-soft"><span><strong className="text-ink">Marketing</strong> · ad measurement (Google Consent Mode v2)</span><input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} /></label>
            </div>
          )}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <button type="button" onClick={() => decide({ analytics: true, marketing: true })} className="min-h-11 rounded-xl bg-brand px-5 font-semibold text-brand-ink">Accept all</button>
            <button type="button" onClick={() => decide({ analytics: false, marketing: false })} className="min-h-11 rounded-xl border border-line2 px-5 font-semibold text-text">Reject all</button>
            {custom ? (
              <button type="button" onClick={() => decide({ analytics, marketing })} className="min-h-11 rounded-xl border border-line2 px-5 font-semibold text-text">Save choices</button>
            ) : (
              <button type="button" onClick={() => setCustom(true)} className="min-h-11 px-3 font-semibold text-accent">Customise</button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
