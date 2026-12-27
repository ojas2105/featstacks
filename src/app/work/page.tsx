import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { impact } from "@/data/site";
import { Button, Container, Eyebrow, H2, PageIntro } from "@/components/ui";
import { CareerChart, ChartPanel, CwvChart, LoadChart, RatingsChart } from "@/components/work/Charts";

export const metadata: Metadata = { title: "Work & case studies", description: "Case studies, charts and results: SureCookie (30,000+ installs) and WP Cookie Consent (65–70% faster).", alternates: { canonical: "/work" } };

function Tiles({ items }: { items: { v: string; l: string; hl?: boolean }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((t) => <div key={t.l} className="rounded-[18px] border border-line bg-surface p-5"><dd className={`font-display text-[30px] font-bold ${t.hl ? "text-good" : "text-ink"}`}>{t.v}</dd><dt className="mt-1.5 text-sm leading-snug text-muted">{t.l}</dt></div>)}
    </dl>
  );
}

function CaseStudy({ id, label, title, role, problem, built, results, top, bottom }: { id: string; label: string; title: string; role: string; problem: string; built: string[]; results: { v: string; l: string; hl?: boolean }[]; top?: ReactNode; bottom?: ReactNode }) {
  return (
    <Container id={id} className="pt-24">
      <Eyebrow>{label}</Eyebrow>
      <H2 className="mb-2">{title}</H2>
      <p className="mb-8 text-muted">{role}</p>
      {top}
      <div className="my-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-[20px] border border-line bg-surface p-7"><p className="mb-2.5 text-[13px] font-bold tracking-wider text-bad">THE CHALLENGE</p><p className="leading-relaxed text-soft">{problem}</p></div>
        <div className="rounded-[20px] border border-line bg-surface p-7"><p className="mb-2.5 text-[13px] font-bold tracking-wider text-accent">WHAT I BUILT</p><ul className="list-disc space-y-2 pl-5 text-[15px] leading-normal text-soft">{built.map((b) => <li key={b}>{b}</li>)}</ul></div>
      </div>
      <p className="mb-3 text-[13px] font-bold tracking-wider text-good">THE RESULTS</p>
      <Tiles items={results} />
      {bottom}
    </Container>
  );
}

const projects = [
  { p: "SureCookie", u: "https://surecookie.com", r: "Core developer", s: "PHP, React, WP REST API, MySQL", res: "30,000+ installs, 7-figure INR launch" },
  { p: "SureCookie Library", u: "https://library.surecookie.com", r: "Built Python toolkit", s: "Python, scanning, APIs", res: "Public cloud cookie scanner" },
  { p: "WP Cookie Consent", u: "https://wordpress.org/plugins/gdpr-cookie-consent/", r: "Developer, UI/UX revamp lead", s: "PHP, JavaScript, MaxMind", res: "65–70% faster, 1,000+ customers" },
  { p: "WPEKA SaaS platform", u: "", r: "Architect", s: "SaaS, APIs, licensing", res: "Cloud premium features delivery" },
  { p: "@bsf/force-ui", u: "", r: "Contributor", s: "React, design systems", res: "Tour and onboarding components" },
];

export default function WorkPage() {
  return (
    <>
      <PageIntro label="// work" title="Real products. Measurable results." sub="Case studies, charts and numbers from products I have built and shipped, used on tens of thousands of websites." />
      <Container className="pt-[72px]"><h2 className="mb-6 font-display text-[32px] font-bold text-ink">Impact at a glance</h2><Tiles items={impact} /></Container>

      <CaseStudy
        id="surecookie" label="// case study 01" title="SureCookie: privacy compliance at scale" role="Core developer · Brainstorm Force · Aug 2025 – Present"
        problem="Website owners needed a cookie consent tool that truly blocks tracking before consent and keeps audit-proof records, without visitor-based pricing. It had to satisfy GDPR, CCPA, IAB TCF and Google Consent Mode, and launch fast."
        built={["Data subject request workflows for all six GDPR rights, with hash-chain audit logs", "IAB TCF v2.3 and Google Consent Mode v2 compliance", "Consent forwarding for WordPress Multisite with a React admin", "Freeze-mode consent modal and secure HTML banners", "Python audit toolkit for the SureCookie Library scanner"]}
        results={[{ v: "30,000+", l: "installs within weeks" }, { v: "7-figure", l: "INR revenue in 25 days", hl: true }, { v: "4.9 ★", l: "26 WordPress.org reviews" }, { v: "42+", l: "company sites made compliant" }]}
        top={
          <div className="grid gap-4 md:grid-cols-2">
            <figure className="m-0"><Image src="/images/surecookie-dashboard.webp" alt="SureCookie dashboard with consent overview and recent consent logs" width={1504} height={896} className="h-auto w-full rounded-[14px] border border-line2" /><figcaption className="mt-2 text-[13px] text-muted">Dashboard: consent overview and banner status</figcaption></figure>
            <figure className="m-0"><Image src="/images/surecookie-logs.webp" alt="SureCookie consent logs table with search, statuses and export" width={1504} height={896} className="h-auto w-full rounded-[14px] border border-line2" /><figcaption className="mt-2 text-[13px] text-muted">Consent logs: searchable audit records for GDPR proof</figcaption></figure>
          </div>
        }
        bottom={
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <ChartPanel title="WordPress.org rating distribution" sub="4.9 out of 5 from 26 reviews" source="Source: wordpress.org/support/plugin/surecookie/reviews"><RatingsChart /></ChartPanel>
            <div className="rounded-[20px] border border-line bg-surface p-6">
              <p className="mb-3.5 font-display text-[19px] font-semibold text-ink">Compliance coverage I engineered</p>
              <table className="w-full border-collapse text-sm">
                <thead><tr><th scope="col" className="border-b border-line py-2 text-left font-medium text-muted">Standard</th><th scope="col" className="border-b border-line py-2 text-left font-medium text-muted">What I built</th></tr></thead>
                <tbody>
                  {[["GDPR", "Workflows for all 6 data subject rights, hash-chain audit logs"], ["IAB TCF v2.3", "Led compliance work"], ["Consent Mode v2", "Google CMP certification readiness"], ["Multisite", "Consent forwarding and withdrawal propagation"]].map(([a, b]) => (
                    <tr key={a}><td className="border-b border-line py-2.5 pr-3 text-ink">{a}</td><td className="border-b border-line py-2.5 text-soft">{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        }
      />

      <CaseStudy
        id="wp-cookie-consent" label="// case study 02" title="WP Cookie Consent: 65–70% faster" role="Developer · Hummingbird Web Solutions · Sep 2023 – May 2025"
        problem="The plugin was slowing customer websites down, scoring 68 on Core Web Vitals, and premium features were hard to deliver and license as separate downloads."
        built={["Performance overhaul that cut load time by 65–70%", "A SaaS platform delivering premium features from the cloud", "Full UI/UX revamp with a new consent-status dashboard", "MaxMind geo-targeted banners and 140+ languages", "75+ critical bugs resolved"]}
        results={[{ v: "68 → 85+", l: "Core Web Vitals", hl: true }, { v: "65–70%", l: "faster load time", hl: true }, { v: "1,000+", l: "new customers in a month" }, { v: "140+", l: "languages" }]}
        bottom={
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <ChartPanel title="Core Web Vitals score" sub="Higher is better, out of 100" source="Source: my work on WP Cookie Consent, 2023–2025" legend><CwvChart /></ChartPanel>
            <ChartPanel title="Relative load time" sub="Before = 100 · lower is better" source="65–70% reduction after optimisation" legend><LoadChart /></ChartPanel>
          </div>
        }
      />

      <Container className="pt-24">
        <h2 className="mb-6 font-display text-[32px] font-bold text-ink">All projects</h2>
        <div className="overflow-x-auto rounded-[20px] border border-line bg-surface px-6 py-2">
          <table className="w-full min-w-[720px] border-collapse text-[15px]">
            <thead><tr>{["Project", "My role", "Stack", "Result"].map((h) => <th key={h} scope="col" className="border-b border-line2 py-3.5 pr-3 text-left font-medium text-muted">{h}</th>)}</tr></thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.p}>
                  <td className="border-b border-line py-3.5 pr-3 font-semibold text-ink">{p.u ? <a href={p.u} className="text-ink">{p.p} ↗</a> : p.p}</td>
                  <td className="border-b border-line py-3.5 pr-3 text-soft">{p.r}</td>
                  <td className="border-b border-line py-3.5 pr-3 text-muted">{p.s}</td>
                  <td className="border-b border-line py-3.5 text-good-text">{p.res}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>

      <Container className="pt-24"><ChartPanel title="Career timeline" sub="Professional experience, Sep 2023 to today" source="Hover a bar for details"><CareerChart /></ChartPanel></Container>

      <Container className="py-24">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-brand p-10 md:p-12">
          <div className="min-w-0 flex-[999_1_420px]"><h2 className="mb-2.5 font-display text-[38px] font-bold text-white">Want results like these?</h2><p className="text-[17px] text-white/85">Let&apos;s talk about your project. Free 15-minute call.</p></div>
          <Button href="/contact" variant="light" className="!bg-white !text-[#0a0c11]" track="work_cta">Start a project</Button>
        </div>
      </Container>
    </>
  );
}
