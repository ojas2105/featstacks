import Image from "next/image";
import Link from "next/link";
import { heroStats, orbitServices, site } from "@/data/site";
import { Button } from "@/components/ui";
import { SlotsBadge } from "./SlotsBadge";
import { IntroVideo } from "./IntroVideo";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-6 pb-20 pt-16">
      <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6">
        <SlotsBadge />
        <p className="font-mono text-[15px] text-accent">Hi, I&apos;m Ojas, a full-stack developer</p>
        <h1 className="font-display text-5xl font-bold leading-[1.04] tracking-[-1.8px] text-ink md:text-[62px]">
          I build secure web apps, plugins and AI-powered features.
        </h1>
        <p className="max-w-[580px] text-[19px] leading-relaxed text-muted">
          Full-stack developer (PHP, Python, React, Vue, MySQL) with 3+ years building WordPress plugins, SaaS platforms and REST APIs. I helped launch SureCookie, a privacy plugin with 30,000+ installs, and I bring the same product-grade quality to your project.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1.5">
          <Button href="/contact" track="hero_quote">Get a free quote →</Button>
          <Button href="/work" variant="ghost">View my work</Button>
          <IntroVideo />
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-semibold">
          <span className="font-medium text-muted">Hire me on</span>
          <Link href="/contact#platforms" className="text-text">Upwork ↗</Link>
          <Link href="/contact#platforms" className="text-text">Fiverr ↗</Link>
          <a href={site.linkedin} className="text-text">LinkedIn ↗</a>
          <Link href="/contact#platforms" className="text-accent">+9 more</Link>
          <a href={site.resume} download className="text-good" data-track="download_cv">Download CV ↓</a>
        </div>
        <dl className="mt-2 flex flex-wrap gap-7 border-t border-line pt-4">
          {heroStats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className={`font-display text-[28px] font-bold ${s.highlight ? "text-good" : "text-ink"}`}>{s.value}</dd>
              <dd className="text-sm text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative min-w-0 flex-[1_1_460px] max-md:flex max-md:flex-wrap max-md:justify-center max-md:gap-2.5 md:h-[620px]">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -ml-[250px] -mt-[250px] hidden h-[500px] w-[500px] animate-spin-slow rounded-full border border-dashed border-line md:block" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -ml-[230px] -mt-[330px] hidden h-[460px] w-[460px] rounded-full md:block" style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--brand) 11%, transparent) 0%, color-mix(in srgb, var(--brand) 4%, transparent) 40%, transparent 70%)" }} />
        <div className="relative z-[2] mx-auto mb-3 h-[360px] w-[360px] md:absolute md:left-1/2 md:top-1/2 md:-ml-[240px] md:-mt-[270px] md:mb-0 md:h-[480px] md:w-[480px]">
          <Image src="/images/ojas.webp" alt="Portrait of Ojas Awachat" fill priority sizes="(max-width: 768px) 360px, 480px" className="object-contain transition-transform duration-500 hover:scale-[1.03]" />
        </div>
        {orbitServices.map((s) => (
          <div key={s.label} className={`z-[3] md:absolute md:animate-floaty ${s.pos}`} style={{ animationDelay: s.delay }}>
            <Link href="/services" className="group relative flex items-center rounded-xl border border-line2 bg-surface2 px-3.5 py-2.5 text-sm font-semibold text-text no-underline transition hover:scale-110 hover:border-accent">
              {s.label}
              <span className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 hidden w-[190px] -translate-x-1/2 translate-y-1.5 rounded-[10px] bg-invert px-3 py-2.5 text-[13px] font-medium leading-snug text-invert-ink opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100 md:block">
                {s.tip}
              </span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
