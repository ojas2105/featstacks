import Link from "next/link";
import { nav, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-7 px-6 py-10 text-sm text-muted">
        <div className="flex max-w-[360px] flex-col gap-2">
          <span className="font-display text-xl font-bold text-ink">Feat<span className="text-accent">Stacks</span></span>
          <span>Full-stack developer for WordPress, Shopify, SaaS, AI and privacy compliance. {site.location} · working worldwide.</span>
        </div>
        <div className="flex flex-wrap gap-10">
          <div className="flex flex-col gap-2">
            <strong className="text-ink">Pages</strong>
            <Link href="/" className="text-muted">Home</Link>
            {nav.map((n) => <Link key={n.href} href={n.href} className="text-muted">{n.label}</Link>)}
          </div>
          <div className="flex flex-col gap-2">
            <strong className="text-ink">Contact</strong>
            <a href={`mailto:${site.email}`} className="text-muted">{site.email}</a>
            <a href={site.whatsapp} className="text-muted">WhatsApp</a>
            <a href={site.linkedin} className="text-muted">LinkedIn</a>
            <a href={site.github} className="text-muted">GitHub</a>
          </div>
          <div className="flex flex-col gap-2">
            <strong className="text-ink">Legal</strong>
            <Link href="/privacy" className="text-muted">Privacy policy</Link>
            <Link href="/terms" className="text-muted">Terms & refunds</Link>
            <button type="button" data-cookie-settings className="text-left text-muted underline-offset-2 hover:underline">Cookie settings</button>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-3 px-6 pb-7 text-[13px] text-faint">
        <span>© 2026 FeatStacks · {site.name}. All rights reserved.</span>
        <a href={`https://pagespeed.web.dev/analysis?url=${encodeURIComponent(site.url)}`} className="inline-flex items-center gap-2 rounded-lg border border-good-line bg-good-bg px-2.5 py-1.5 text-good-text no-underline">
          ⚡ Test this site on PageSpeed Insights ↗
        </a>
      </div>
    </footer>
  );
}
