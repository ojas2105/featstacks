import type { Metadata } from "next";
import { clientsHelped, cms, laws, optimisations, pipeline, quickFixes, techStack, vitals } from "@/data/site";
import { Button, Container, Eyebrow, H2, Lead, PageIntro, Tag } from "@/components/ui";
import { BeforeAfter, ComplianceChecker, ScoreRings, ServiceExplorer } from "@/components/services/Interactive";

export const metadata: Metadata = { title: "Services", description: "WordPress, Shopify, AI automation, SaaS, privacy compliance, CI/CD, legacy code modernisation and performance services.", alternates: { canonical: "/services" } };

export default function ServicesPage() {
  return (
    <>
      <PageIntro label="// services" title="Services built for results" sub="From quick fixes to full products: websites, Shopify, AI automation, SaaS, privacy compliance, CI/CD and more." />

      <Container id="checker" className="pt-[72px]"><ComplianceChecker /></Container>

      <Container className="pb-10 pt-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div><Eyebrow>{"// quick fixes"}</Eyebrow><H2>Something broken? I fix it fast.</H2></div>
          <Button href="/contact" variant="light">Report an issue</Button>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickFixes.map((f) => <li key={f} className="card-hover flex items-center gap-3.5 rounded-[14px] border border-line bg-surface px-5 py-4 text-[15px] font-medium text-soft"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-chip text-accent" aria-hidden>🔧</span>{f}</li>)}
        </ul>
      </Container>

      <Container className="py-24">
        <Eyebrow>{"// all services"}</Eyebrow>
        <H2 className="mb-3.5">Everything you need, one developer</H2>
        <Lead className="mb-8 max-w-[640px]">Websites, Shopify, backends, databases, AI, compliance, DevOps and security, built to work together.</Lead>
        <ServiceExplorer />
      </Container>

      <Container id="compliance" className="pb-24">
        <div className="rounded-3xl border border-line bg-bg2 p-8 md:p-11">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[680px]">
              <Eyebrow>{"// legal compliance"}</Eyebrow>
              <h2 className="mb-3 font-display text-[40px] font-bold tracking-tight text-ink">Websites that follow the law, worldwide</h2>
              <p className="leading-relaxed text-muted">Privacy, cookie and accessibility rules are my specialty: I built consent software used on 30,000+ sites. I make your website technically compliant with the major laws in every market you sell to.</p>
            </div>
            <Button href="/contact" variant="light">Make my site compliant</Button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {laws.map((l) => <div key={l.name} className="card-hover rounded-[14px] border border-line bg-surface p-4"><p className="font-display text-[17px] font-semibold text-ink">{l.name}</p><p className="text-[13px] text-muted">{l.where}</p></div>)}
          </div>
          <p className="mt-5 text-[13px] text-faint">I handle the technical implementation: consent, script blocking, data handling, accessibility and legal pages. For legal advice on your specific business, please also consult a lawyer.</p>
        </div>
      </Container>

      <Container id="cicd" className="pb-24">
        <div className="rounded-3xl border border-line bg-bg2 p-8 md:p-12">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-[640px]">
              <Eyebrow>{"// ci/cd & devops"}</Eyebrow>
              <h2 className="mb-3 font-display text-[40px] font-bold tracking-tight text-ink">Automated, safe releases</h2>
              <p className="leading-relaxed text-muted">I set up CI/CD pipelines with GitHub Actions so every change is checked, tested and deployed the same way. No more editing live sites over FTP.</p>
            </div>
            <Button href="/contact" variant="light">Set up my pipeline</Button>
          </div>
          <div className="relative mb-6 h-0.5 bg-line"><span className="absolute -top-[3px] h-2 w-[12%] animate-flow rounded-lg bg-good" /></div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {pipeline.map((p) => <li key={p.n} className="card-hover flex flex-col gap-2 rounded-[14px] border border-line bg-surface p-5"><span className="font-mono text-[13px] text-good">{p.n}</span><span className="font-display text-lg font-semibold text-ink">{p.t}</span><span className="text-sm leading-relaxed text-muted">{p.d}</span></li>)}
          </ol>
          <p className="mt-7 flex flex-wrap gap-2.5">{["GitHub Actions", "Git workflows", "Staging environments", "Automated backups", "Zero-downtime deploys", "Rollback"].map((t) => <span key={t} className="rounded-lg border border-line2 px-3 py-2 text-[13px] font-semibold text-soft">{t}</span>)}</p>
        </div>
      </Container>

      <Container id="performance" className="pb-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[680px]">
            <Eyebrow>{"// performance & scores"}</Eyebrow>
            <H2 className="mb-3">Websites that score well, and stay fast</H2>
            <Lead>Every site I build or optimise is measured with Google Lighthouse and PageSpeed Insights. These are the scores I build to. Click a score to see what I check.</Lead>
          </div>
          <p className="text-[13px] text-muted">Target scores out of 100</p>
        </div>
        <ScoreRings />
        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-4 rounded-[18px] border border-good-line bg-good-bg px-7 py-6">
          <Tag tone="lime">REAL RESULT</Tag>
          <span className="font-display text-2xl font-bold text-ink">Core Web Vitals 68 → 85+</span>
          <span className="font-display text-2xl font-bold text-ink">65–70% faster load</span>
          <span className="text-[15px] text-good-text">1,000+ new customers in a month</span>
        </div>
        <BeforeAfter />
        <h3 className="mb-2 mt-16 font-display text-[28px] font-bold text-ink">Core Web Vitals</h3>
        <p className="mb-6 text-muted">Google&apos;s real-user speed measures, and the &quot;good&quot; thresholds I aim to pass.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {vitals.map((v) => (
            <div key={v.key} className="card-hover flex flex-col gap-2.5 rounded-[18px] border border-line bg-surface p-6">
              <div className="flex items-baseline justify-between"><span className="font-mono text-accent">{v.key}</span><Tag tone="lime">Good</Tag></div>
              <p className="font-display text-[34px] font-bold text-ink">{v.val}</p>
              <p className="font-semibold text-text">{v.name}</p>
              <p className="text-sm leading-relaxed text-muted">{v.text}</p>
            </div>
          ))}
        </div>
        <h3 className="mb-6 mt-16 font-display text-[28px] font-bold text-ink">Included in every optimised site</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {optimisations.map((o) => <div key={o.t} className="card-hover rounded-[14px] border border-line bg-surface p-5"><p className="font-display text-[17px] font-semibold text-ink">{o.t}</p><p className="mt-1 text-sm leading-relaxed text-muted">{o.d}</p></div>)}
        </div>
      </Container>

      <section className="border-y border-line bg-bg2">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-12 px-6 py-24">
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
            <Eyebrow>{"// cms"}</Eyebrow>
            <H2>A website you can manage yourself</H2>
            <Lead>I set up your content management system so you can edit pages, publish posts and add products without touching code, and without breaking the design.</Lead>
            <ul className="mt-2 list-disc space-y-2.5 pl-5 text-soft"><li>Easy-to-use admin with custom fields</li><li>User roles and permissions for your team</li><li>Training video or guide after handover</li><li>Safe updates without losing your changes</li></ul>
          </div>
          <div className="grid min-w-0 flex-[999_1_560px] gap-3.5 sm:grid-cols-2">
            {cms.map((c) => <div key={c.t} className="card-hover rounded-2xl border border-line bg-surface p-6"><p className="font-display text-[19px] font-semibold text-ink">{c.t}</p><p className="mt-2 text-sm leading-relaxed text-muted">{c.d}</p></div>)}
          </div>
        </div>
      </section>

      <Container className="pt-24">
        <Eyebrow>{"// who i help"}</Eyebrow>
        <H2 className="mb-10">Built for businesses of every size</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {clientsHelped.map((c) => <div key={c.t} className="card-hover rounded-[18px] border border-line bg-surface p-7"><h3 className="font-display text-[21px] font-semibold text-ink">{c.t}</h3><p className="mt-2.5 leading-relaxed text-muted">{c.d}</p></div>)}
        </div>
      </Container>

      <Container id="stack" className="py-24">
        <Eyebrow>{"// tech stack"}</Eyebrow>
        <H2 className="mb-10">Tools I use every day</H2>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map((g) => (
            <div key={g.g} className="card-hover flex flex-col gap-2.5 rounded-2xl border border-line bg-surface p-5">
              <span className="font-display text-lg font-semibold text-ink">{g.g}</span>
              <span className="flex flex-wrap gap-1.5">{g.items.map((t) => <span key={t} className="rounded-md border border-line2 bg-surface2 px-2.5 py-1 text-[13px] text-soft">{t}</span>)}</span>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
