import type { Metadata } from "next";
import Link from "next/link";
import { money, packages, plans, priceList, wasPrice } from "@/data/site";
import { Container, Eyebrow, H2, Lead, PageIntro } from "@/components/ui";
import { OfferEnd } from "@/components/home/SlotsBadge";
import { Estimator } from "@/components/pricing/Estimator";
import { Faq } from "@/components/Faq";
import { TrustAndHire } from "@/components/home/HomeSections";

export const metadata: Metadata = { title: "Pricing", description: "Hourly, monthly care plans, fixed-price projects and packages in USD, with a cost estimator.", alternates: { canonical: "/pricing" } };

const Was = ({ v }: { v: number }) => <span className="mr-2 text-xl font-medium text-faint line-through">{money(v)}</span>;
const Off = () => <span className="ml-2 rounded-md bg-lime px-2 py-1 align-middle text-xs font-bold text-lime-ink">-20%</span>;

export default function PricingPage() {
  return (
    <>
      <PageIntro label="// pricing" title="Simple, transparent pricing" sub="Hourly, monthly care plans, fixed-price projects and bundled packages. All prices in USD." />
      <section className="border-b border-line bg-bg2">
        <div className="mx-auto max-w-[1200px] px-6 py-24">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-lime px-6 py-4 text-lime-ink">
            <p className="font-display text-[22px] font-bold">Launch offer: 20% off for new clients</p>
            <p className="font-semibold">Discount already applied below · ends <OfferEnd /></p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="card-hover flex flex-col gap-5 rounded-[22px] border border-line bg-surface p-8">
              <div><h2 className="font-display text-[22px] font-semibold text-ink">Hourly<Off /></h2><p className="text-muted">For fixes, changes and ongoing tasks.</p></div>
              <p className="font-display text-[52px] font-bold text-ink"><Was v={plans.hourly.was} />{money(plans.hourly.price)}<span className="text-[17px] font-medium text-muted"> / hour</span></p>
              <ul className="flex-grow list-disc space-y-2.5 pl-5 text-soft"><li>Minimum 2 hours per task</li><li>Time tracked and shared</li><li>Pay only for work done</li><li>Ideal for small jobs</li></ul>
              <Link href="/contact" data-track="plan_hourly" className="rounded-xl border border-line2 py-4 text-center font-semibold text-text no-underline">Book hours</Link>
            </div>
            <div className="card-hover relative flex flex-col gap-5 rounded-[22px] bg-invert p-8 text-invert-ink">
              <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1.5 text-[13px] font-semibold text-brand-ink">Best value</span>
              <div><h2 className="font-display text-[22px] font-semibold">Monthly care plan</h2><p className="opacity-75">Your site looked after, every month.</p></div>
              <p className="font-display text-[52px] font-bold"><span className="mr-2 text-xl font-medium line-through opacity-55">{money(plans.care.was)}</span>{money(plans.care.price)}<span className="text-[17px] font-medium opacity-75"> / month</span></p>
              <ul className="flex-grow list-disc space-y-2.5 pl-5"><li>Core, plugin and theme updates</li><li>Weekly backups and security scans</li><li>Uptime monitoring</li><li>Up to 3 hours of fixes or changes</li><li>Monthly speed and SEO report</li></ul>
              <p className="rounded-[10px] bg-black/10 px-3.5 py-3 text-sm"><strong>Growth plan, <s className="font-normal">{money(plans.growth.was)}</s> {money(plans.growth.price)}/month:</strong> everything above, plus on-page SEO and up to 8 hours of development or AI work.</p>
              <Link href="/contact" data-track="plan_care" className="rounded-xl bg-brand py-4 text-center font-semibold text-brand-ink no-underline">Start a plan</Link>
            </div>
            <div className="card-hover flex flex-col gap-5 rounded-[22px] border border-line bg-surface p-8">
              <div><h2 className="font-display text-[22px] font-semibold text-ink">Fixed-price project<Off /></h2><p className="text-muted">One clear price for a defined scope.</p></div>
              <p className="font-display text-[52px] font-bold text-ink"><span className="text-[17px] font-medium text-muted">from </span><Was v={plans.project.was} />{money(plans.project.price)}</p>
              <ul className="flex-grow list-disc space-y-2.5 pl-5 text-soft"><li>Scope and price agreed upfront</li><li>Milestone-based payments</li><li>2 rounds of revisions</li><li>7 days of free bug fixes after launch</li></ul>
              <Link href="/contact" data-track="plan_project" className="rounded-xl border border-line2 py-4 text-center font-semibold text-text no-underline">Get a quote</Link>
            </div>
          </div>

          <h2 className="mb-2 mt-14 font-display text-[28px] font-bold text-ink">Packages: more done, less spent</h2>
          <p className="mb-6 text-muted">Bundled services at a lower price than buying them separately.</p>
          <div className="grid gap-4 lg:grid-cols-3">
            {packages.map((p) => (
              <div key={p.title} className="card-hover flex flex-col gap-3.5 rounded-[20px] border border-line bg-surface p-7">
                <div className="flex items-center justify-between gap-2.5"><h3 className="font-display text-[21px] font-semibold text-ink">{p.title}</h3><span className="rounded-md bg-lime px-2 py-1 text-xs font-semibold text-lime-ink">Save {money(p.was - p.price)}</span></div>
                <p className="flex items-baseline gap-2.5"><span className="font-display text-4xl font-bold text-ink">{money(p.price)}</span><span className="text-faint line-through">{money(p.was)}</span></p>
                <p className="text-[13px] text-muted">{p.count} · {p.valid}</p>
                <ul className="flex-grow list-disc space-y-2 pl-5 text-[15px] text-soft">{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link href="/contact" data-track={`package_${p.title}`} className="rounded-xl border border-line2 py-3.5 text-center font-semibold text-text no-underline">Get this package</Link>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[22px] border border-line bg-surface p-8">
            <h2 className="mb-4 font-display text-[22px] font-semibold text-ink">Project prices, starting from</h2>
            <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {priceList.map(([n, p]) => (
                <div key={n} className="flex justify-between gap-4 border-b border-line py-3.5 text-[15px]">
                  <dt className="text-soft">{n}</dt>
                  <dd className="whitespace-nowrap"><span className="mr-2 text-[13px] text-faint line-through">{money(wasPrice(p))}</span><span className="font-semibold text-ink">{money(p)}</span></dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-muted">Starting prices with the launch offer applied. The final quote depends on scope.</p>
          </div>
        </div>
      </section>

      <Container id="estimator" className="pt-24">
        <Eyebrow>{"// cost estimator"}</Eyebrow>
        <H2 className="mb-3">Estimate your project in 30 seconds</H2>
        <Lead className="mb-8">Pick what you need and see an instant price range.</Lead>
        <Estimator />
      </Container>

      <TrustAndHire />

      <section id="faq" className="mx-auto max-w-[900px] px-6 pb-24">
        <Eyebrow>{"// faq"}</Eyebrow>
        <H2 className="mb-8">Common questions</H2>
        <Faq />
      </section>
    </>
  );
}
