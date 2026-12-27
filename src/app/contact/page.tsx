import type { Metadata } from "next";
import { platforms, site } from "@/data/site";
import { Container, Eyebrow, H2, Lead, PageIntro } from "@/components/ui";
import { EnquiryPanel } from "@/components/contact/EnquiryPanel";
import { Booking } from "@/components/contact/Booking";

export const metadata: Metadata = { title: "Contact", description: "Describe your project with AI, send an enquiry, book a free call or hire Ojas on your favourite freelance platform.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <>
      <PageIntro label="// contact" title="Let's build something great" sub="Describe your project with AI, fill the form, book a call or hire me on your favourite platform." />
      <Container className="py-24">
        <div className="flex flex-wrap overflow-hidden rounded-[28px] border border-line bg-surface">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5 bg-surface2 p-10 md:p-12">
            <Eyebrow>{"// let's talk"}</Eyebrow>
            <h2 className="font-display text-[40px] font-bold leading-[1.1] tracking-tight text-ink">Tell me about your project</h2>
            <p className="leading-relaxed text-muted">Share a few details and I&apos;ll reply within 24 hours with a plan, timeline and quote. No obligation.</p>
            <div className="flex flex-col gap-3.5 pt-2 text-[15px]">
              <a href={`mailto:${site.email}`} className="text-text no-underline" data-track="contact_email"><span className="text-muted">Email · </span>{site.email}</a>
              <a href={site.whatsapp} className="text-text no-underline" data-track="contact_whatsapp"><span className="text-muted">WhatsApp · </span>{site.phone}</a>
              <span className="text-text"><span className="text-muted">Based in · </span>{site.location} (IST), available for US/UK hours</span>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-3">
              <a href={site.linkedin} className="rounded-[10px] border border-line2 px-3.5 py-2.5 text-sm font-semibold text-text no-underline">LinkedIn</a>
              <a href={site.github} className="rounded-[10px] border border-line2 px-3.5 py-2.5 text-sm font-semibold text-text no-underline">GitHub</a>
            </div>
          </div>
          <div className="min-w-0 flex-[999_1_480px] p-10 md:p-12"><EnquiryPanel /></div>
        </div>
      </Container>

      <Container id="book" className="pb-24">
        <Eyebrow>{"// book a session"}</Eyebrow>
        <H2 className="mb-3">Talk to me directly</H2>
        <Lead className="mb-10">Pick a session, choose a time that suits you, and get expert help fast.</Lead>
        <Booking />
      </Container>

      <Container id="platforms" className="pb-24">
        <Eyebrow>{"// hire me on"}</Eyebrow>
        <H2 className="mb-3">Work with me on your favourite platform</H2>
        <Lead className="mb-8">Prefer platform payment protection? Hire me on any of these, or contact me directly.</Lead>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((p) => {
            const inner = (<><span className="flex items-center justify-between font-display text-lg font-semibold text-ink">{p.n}<span className="text-[15px] text-accent" aria-hidden>{p.url ? "↗" : ""}</span></span><span className="text-[13px] text-muted">{p.url ? p.d : "Profile coming soon"}</span></>);
            return p.url ? (
              <a key={p.n} href={p.url} data-track={`platform_${p.n}`} className="card-hover flex flex-col gap-1.5 rounded-[14px] border border-line bg-surface p-5 no-underline">{inner}</a>
            ) : (
              <div key={p.n} className="flex flex-col gap-1.5 rounded-[14px] border border-line bg-surface p-5 opacity-70">{inner}</div>
            );
          })}
        </div>
      </Container>
    </>
  );
}
