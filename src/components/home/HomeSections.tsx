import Image from "next/image";
import Link from "next/link";
import { commercial, guarantees, impact, marquee, reviews, serviceCategories } from "@/data/site";
import { Button, Card, Container, Eyebrow, H2, Tag } from "@/components/ui";

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee overflow-hidden border-y border-line bg-bg2 py-5" aria-label="Technologies I use">
      <div className="flex w-max animate-marquee gap-12">
        {items.map((m, i) => <span key={i} className="whitespace-nowrap font-display text-lg font-semibold text-faint" aria-hidden={i >= marquee.length}>{m}</span>)}
      </div>
    </div>
  );
}

export function ImpactStrip() {
  const six = impact.slice(0, 6);
  return (
    <Container className="pt-[72px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-[32px] font-bold text-ink">Impact by the numbers</h2>
        <Link href="/work" className="font-semibold">See the charts and case studies →</Link>
      </div>
      <dl className="grid grid-cols-2 overflow-hidden rounded-[18px] border border-line bg-surface sm:grid-cols-3 lg:grid-cols-6">
        {six.map((s) => (
          <div key={s.l} className="border-b border-r border-line p-5">
            <dd className={`font-display text-3xl font-bold ${s.hl ? "text-good" : "text-ink"}`}>{s.v}</dd>
            <dt className="mt-1 text-sm text-muted">{s.l}</dt>
          </div>
        ))}
      </dl>
    </Container>
  );
}

export function ServiceOverview() {
  return (
    <Container className="py-24">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
        <div><Eyebrow>{"// what i do"}</Eyebrow><H2>One developer, the full stack</H2></div>
        <Button href="/services" variant="light">See all services →</Button>
      </div>
      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {serviceCategories.map((c) => (
          <Link key={c.title} href="/services" className="card-hover flex flex-col gap-2 rounded-2xl border border-line bg-surface p-6 no-underline">
            <span className="flex justify-between font-display text-[19px] font-semibold text-ink">{c.title}<span className="text-accent" aria-hidden>→</span></span>
            <span className="text-sm leading-relaxed text-muted">{c.text}</span>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[18px] border border-good-line bg-good-bg px-7 py-6">
        <Tag tone="lime">REAL RESULT</Tag>
        <span className="font-display text-2xl font-bold text-ink">Core Web Vitals 68 → 85+</span>
        <span className="font-display text-2xl font-bold text-ink">65–70% faster load</span>
        <Link href="/services#performance" className="text-[15px] text-good-text">How I optimise websites →</Link>
      </div>
    </Container>
  );
}

export function Commercial() {
  return (
    <Container className="pb-24">
      <div className="flex flex-wrap gap-9 rounded-3xl border border-line bg-bg2 p-8 md:p-11">
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-3.5">
          <Eyebrow>{"// commercial projects"}</Eyebrow>
          <h2 className="font-display text-[38px] font-bold leading-[1.1] tracking-tight text-ink">Built for business, ready to sell</h2>
          <p className="leading-relaxed text-muted">I build commercial products end to end, the same way I shipped SureCookie: secure, scalable and legally compliant. You get full ownership of the code and a commercial licence to sell, rebrand or resell it.</p>
          <p className="flex flex-wrap gap-2">{["100% code ownership", "Commercial licence", "NDA on request", "Legally compliant"].map((t) => <Tag key={t} tone="good">{t}</Tag>)}</p>
        </div>
        <div className="grid min-w-0 flex-[999_1_520px] gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {commercial.map((c) => (
            <div key={c.title} className="rounded-[14px] border border-line bg-surface p-5">
              <p className="mb-1.5 font-display text-lg font-semibold text-ink">{c.title}</p>
              <p className="text-sm leading-relaxed text-muted">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}

export function FeaturedWork() {
  return (
    <section className="border-y border-line bg-bg2">
      <div className="mx-auto max-w-[1200px] px-6 py-24">
        <Eyebrow>{"// selected work"}</Eyebrow>
        <H2 className="mb-10">Projects I have built</H2>
        <article className="card-hover flex flex-wrap overflow-hidden rounded-[22px] border border-line bg-surface">
          <div className="flex min-w-0 flex-[1_1_440px] items-center justify-center bg-surface2 p-7">
            <Image src="/images/surecookie-dashboard.webp" alt="SureCookie dashboard showing consent overview and recent consent logs" width={1504} height={896} className="h-auto w-full max-w-[560px] rounded-xl border border-line2" />
          </div>
          <div className="flex min-w-0 flex-[1_1_400px] flex-col justify-center gap-4 p-10">
            <p className="flex flex-wrap gap-2"><Tag tone="lime">Featured</Tag><Tag>WordPress plugin</Tag></p>
            <h3 className="font-display text-[32px] font-bold text-ink">SureCookie</h3>
            <p className="leading-relaxed text-muted">A GDPR/CCPA cookie consent and privacy-compliance plugin by Brainstorm Force. As a core developer I built Data Subject Request workflows for all six GDPR rights with hash-chain audit logs, led IAB TCF v2.3 and Google Consent Mode v2 compliance, and built consent forwarding for WordPress Multisite. The launch reached 30,000+ installs, a 4.9-star rating and 7-figure INR revenue in its first 25 days.</p>
            <p className="text-sm text-soft">PHP · React · WP REST API · MySQL · GDPR / CCPA · IAB TCF · Consent Mode v2</p>
            <div className="flex flex-wrap gap-5 font-semibold"><Link href="/work#surecookie">Read the case study →</Link><a href="https://surecookie.com">surecookie.com ↗</a></div>
          </div>
        </article>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {[
            { tag: "Cloud tool · Python", t: "SureCookie Library", d: "A public cookie scanner with a live inventory of cookies, scripts and iframes. I built the Python toolkit for sitemap harvesting, TTFB audits and batch scanning.", u: "https://library.surecookie.com", l: "library.surecookie.com ↗" },
            { tag: "SaaS architecture", t: "WPEKA SaaS platform", d: "A SaaS layer connecting WordPress sites to cloud-hosted premium features through an API, simplifying licensing, onboarding and updates.", u: "", l: "" },
            { tag: "Performance · WordPress", t: "WP Cookie Consent", d: "Cut load time by 65–70% and lifted Core Web Vitals from 68 to 85+, driving 1,000+ new customers in a month.", u: "/work#wp-cookie-consent", l: "Read the case study →" },
          ].map((p) => (
            <Card key={p.t} className="flex flex-col gap-3 p-7">
              <p className="text-[13px] font-semibold text-accent">{p.tag}</p>
              <h3 className="font-display text-[23px] font-bold text-ink">{p.t}</h3>
              <p className="flex-grow text-[15px] leading-relaxed text-muted">{p.d}</p>
              {p.u && <a href={p.u} className="font-semibold">{p.l}</a>}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <Container className="pt-24">
      <Eyebrow>{"// reviews"}</Eyebrow>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <div><H2 className="mb-2.5">What users say about my work</H2><p className="text-muted">Review titles from WordPress.org for SureCookie, a plugin I worked on.</p></div>
        <a href="https://wordpress.org/support/plugin/surecookie/reviews/" className="card-hover flex items-center gap-3.5 rounded-[14px] border border-line bg-surface px-5 py-3.5 no-underline">
          <span className="font-display text-[32px] font-bold text-ink">4.9</span>
          <span><span className="block tracking-widest text-warn" aria-hidden>★★★★★</span><span className="text-[13px] text-muted">26 reviews on WordPress.org ↗</span></span>
        </a>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map((r) => (
          <figure key={r.n} className="card-hover m-0 flex flex-col gap-4 rounded-[18px] border border-line bg-surface p-7">
            <span className="font-display text-[40px] leading-[0.6] text-line2" aria-hidden>“</span>
            <blockquote className="flex-grow leading-relaxed text-soft">{r.q}</blockquote>
            <figcaption className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-chip font-bold text-accent" aria-hidden>{r.n[0]}</span>
              <span><strong className="block text-[15px] text-ink">{r.n}</strong><span className="text-[13px] text-muted">WordPress.org review · SureCookie</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Container>
  );
}

export function TrustAndHire() {
  return (
    <Container className="py-24">
      <div className="grid gap-x-10 gap-y-6 rounded-[22px] border border-line bg-surface p-9 md:grid-cols-2 lg:grid-cols-3">
        {guarantees.map((g) => (
          <div key={g.t} className="flex items-start gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-good-bg font-bold text-good" aria-hidden>✓</span>
            <div><p className="font-semibold text-ink">{g.t}</p><p className="text-sm leading-relaxed text-muted">{g.d}</p></div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-7 rounded-3xl bg-brand p-10 md:p-12">
        <div className="min-w-0 flex-[999_1_420px]">
          <h2 className="mb-2.5 font-display text-[38px] font-bold tracking-tight text-white">Looking for a reliable freelance developer?</h2>
          <p className="text-[17px] leading-relaxed text-white/85">Tell me about your project today. Most small tasks can start within 24 to 48 hours.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" data-track="band_hire" className="rounded-xl bg-white px-6 py-4 font-semibold text-[#0a0c11] no-underline">Hire me now</Link>
          <Link href="/contact#book" data-track="band_call" className="rounded-xl bg-black/25 px-6 py-4 font-semibold text-white no-underline">Book a free call</Link>
        </div>
      </div>
    </Container>
  );
}
