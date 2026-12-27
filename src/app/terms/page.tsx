import type { Metadata } from "next";
import { site } from "@/data/site";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Terms & refunds", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <>
      <PageIntro label="// legal" title="Terms & refund policy" sub="How projects, payments and refunds work. Last updated: [DATE]." />
      <article className="mx-auto max-w-[760px] space-y-6 px-6 py-16 leading-relaxed text-soft [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink">
        <p className="rounded-xl border border-good-line bg-good-bg p-4 text-sm text-good-text">Template: review these terms, fill in the bracketed parts and have them checked before launch. It is not legal advice.</p>
        <h2>Quotes and scope</h2>
        <p>Prices on this site are starting points. Every project gets a written quote with scope, timeline and milestones before work starts. Work outside the agreed scope is quoted separately.</p>
        <h2>Payments</h2>
        <p>Fixed-price projects are paid in milestones, usually [50%] upfront and [50%] on delivery. Hourly work is billed weekly. Monthly plans are billed in advance. Launch-offer discounts apply to new clients only.</p>
        <h2>Ownership</h2>
        <p>Once paid in full, you own the code written for your project, with a commercial licence to use, modify and resell it. Third-party plugins, themes and libraries keep their own licences.</p>
        <h2>Refunds</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Paid sessions can be rescheduled up to 12 hours before the call, or refunded in full if I cancel.</li>
          <li>Priority DM: full refund if I don&apos;t reply within 24 hours.</li>
          <li>Project deposits are refundable for work not yet started; completed milestones are not refundable.</li>
        </ul>
        <h2>Support</h2>
        <p>Fixed-price projects include 7 days of free bug fixes after launch for issues in my work.</p>
        <h2>Contact</h2>
        <p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </article>
    </>
  );
}
