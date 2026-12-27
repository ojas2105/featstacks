import type { Metadata } from "next";
import { site } from "@/data/site";
import { PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <>
      <PageIntro label="// legal" title="Privacy policy" sub="How this website collects and uses your data. Last updated: [DATE]." />
      <article className="mx-auto max-w-[760px] space-y-6 px-6 py-16 leading-relaxed text-soft [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-ink">
        <p className="rounded-xl border border-good-line bg-good-bg p-4 text-sm text-good-text">Template: review this policy, fill in the bracketed parts and have it checked before launch. It is not legal advice.</p>
        <h2>Who I am</h2>
        <p>This website is run by {site.name}, a freelance developer based in {site.location}. Contact: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        <h2>What I collect</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Enquiries and bookings:</strong> your name, email, message, project brief and requested time, sent to me by email so I can reply.</li>
          <li><strong>AI features:</strong> text you type into the AI brief assistant or chat is sent to Google&apos;s Gemini API to generate a response. Please don&apos;t enter sensitive personal data.</li>
          <li><strong>Analytics (only with your consent):</strong> anonymous page views, clicks and device information, with IP addresses not stored.</li>
        </ul>
        <h2>Legal basis</h2>
        <p>Enquiries are processed to respond to your request (steps before a contract). Analytics and marketing cookies run only with your consent, which you can change at any time via &quot;Cookie settings&quot; in the footer.</p>
        <h2>Service providers</h2>
        <p>Hosting: [Netlify/Cloudflare]. Email delivery: Resend. AI: Google Gemini API. Analytics: [PostHog / Google Analytics]. Each processes data only to provide its service.</p>
        <h2>How long I keep data</h2>
        <p>Enquiry emails are kept for up to [24 months] or as long as needed for an ongoing project. Analytics data is kept for [12 months].</p>
        <h2>Your rights</h2>
        <p>Under GDPR, India&apos;s DPDP Act and similar laws you can ask to access, correct, delete or export your data, or object to processing. Email <a href={`mailto:${site.email}`}>{site.email}</a> and I&apos;ll respond within 30 days.</p>
      </article>
    </>
  );
}
