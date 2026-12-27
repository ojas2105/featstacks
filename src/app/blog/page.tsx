import type { Metadata } from "next";
import { blogPosts } from "@/data/site";
import { Container, PageIntro } from "@/components/ui";

export const metadata: Metadata = { title: "Blog", description: "Guides on privacy compliance, WordPress performance, Shopify and AI automation.", alternates: { canonical: "/blog" } };

export default function BlogPage() {
  return (
    <>
      <PageIntro label="// blog" title="Notes on building better websites" sub="Practical guides on privacy compliance, WordPress performance, Shopify and AI automation." />
      <Container className="py-[72px]">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((p) => (
            <article key={p.h} className="card-hover flex flex-col gap-3 rounded-[20px] border border-line bg-surface p-7">
              <div className="flex items-center justify-between"><span className="rounded-md bg-chip px-2.5 py-1 text-xs font-semibold text-accent">{p.c}</span><span className="text-xs text-faint">{p.t} read · Coming soon</span></div>
              <h2 className="font-display text-[22px] leading-snug text-ink">{p.h}</h2>
              <p className="leading-relaxed text-muted">{p.d}</p>
            </article>
          ))}
        </div>
      </Container>
    </>
  );
}
