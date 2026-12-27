import type { Metadata } from "next";
import { site, steps, timeline, whyMe } from "@/data/site";
import { Button, Container, Eyebrow, H2, PageIntro } from "@/components/ui";
import { Reviews } from "@/components/home/HomeSections";

export const metadata: Metadata = { title: "About", description: "Ojas Awachat: full-stack developer from Nagpur, India. Experience at Brainstorm Force (SureCookie) and Hummingbird Web Solutions.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <>
      <PageIntro label="// about" title="Hi, I'm Ojas" sub="A full-stack developer from Nagpur, India, building product-grade websites, plugins, SaaS and AI features for clients worldwide." />
      <Container className="flex flex-wrap gap-12 pt-24">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
          <Eyebrow>{"// about me"}</Eyebrow>
          <H2>A developer who treats your project like his own</H2>
          <p className="text-[17px] leading-[1.7] text-muted">I&apos;m Ojas, a full-stack developer from Nagpur, India, with 3+ years of experience. At Brainstorm Force I&apos;m a core developer on SureCookie, which reached 30,000+ installs and 7-figure INR revenue within weeks of launch. Before that, at Hummingbird Web Solutions, I built a SaaS platform for WP Cookie Consent and cut its load time by 65–70%, which brought in 1,000+ new customers in a month.</p>
          <p className="text-[17px] leading-[1.7] text-muted">Clients hire me because I communicate clearly, write secure code and deliver on time. I take on a small number of freelance projects so each one gets my full attention.</p>
          <div className="flex flex-wrap gap-3 pt-1.5">
            <Button href="/contact" track="about_hire">Hire me</Button>
            <Button href={site.resume} variant="ghost" download track="download_cv">Download CV</Button>
          </div>
        </div>
        <ol className="flex min-w-0 flex-[1_1_420px] flex-col border-l-2 border-line pl-7">
          {timeline.map((t, i) => (
            <li key={t.when} className={`relative ${i < timeline.length - 1 ? "pb-7" : ""}`}>
              <span className={`absolute -left-[36px] top-1 h-3.5 w-3.5 rounded-full ${t.current ? "bg-brand" : "bg-line2"}`} aria-hidden />
              <p className="mb-1 text-[13px] font-semibold text-accent">{t.when}</p>
              <h3 className="mb-1.5 font-display text-xl text-ink">{t.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{t.text}</p>
            </li>
          ))}
        </ol>
      </Container>

      <Container className="pt-[72px]">
        <div className="grid gap-4 md:grid-cols-2">
          <a href={site.github} className="card-hover flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-7 no-underline">
            <span className="font-display text-[22px] font-semibold text-ink">github.com/ojas2105</span>
            <span className="leading-relaxed text-muted">Code samples, problem-solving practice and experiments in PHP, JavaScript, React, Python and Vue.</span>
            <span className="font-semibold text-accent">View GitHub profile ↗</span>
          </a>
          <a href={site.linkedin} className="card-hover flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-7 no-underline">
            <span className="font-display text-[22px] font-semibold text-ink">LinkedIn</span>
            <span className="leading-relaxed text-muted">Full work history, recommendations and updates. Connect with me for collaborations and freelance work.</span>
            <span className="font-semibold text-accent">Connect on LinkedIn ↗</span>
          </a>
        </div>
      </Container>

      <Container className="py-24">
        <Eyebrow>{"// why work with me"}</Eyebrow>
        <H2 className="mb-10">Built properly, from day one</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyMe.map((w, i) => <div key={w.title} className="card-hover flex flex-col gap-2.5 rounded-[18px] border border-line bg-surface p-7"><span className="font-mono text-sm text-good">0{i + 1}</span><h3 className="font-display text-[21px] font-semibold text-ink">{w.title}</h3><p className="leading-relaxed text-muted">{w.text}</p></div>)}
        </div>
        <ol className="mt-14 grid overflow-hidden rounded-[18px] border border-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => <li key={s.title} className="border-b border-r border-line bg-bg2 p-6"><p className="mb-2 text-[13px] font-semibold text-accent">STEP {i + 1}</p><h3 className="mb-1.5 font-display text-[19px] text-ink">{s.title}</h3><p className="text-sm leading-relaxed text-muted">{s.text}</p></li>)}
        </ol>
      </Container>
      <Reviews />
      <div className="pb-24" />
    </>
  );
}
