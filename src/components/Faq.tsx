import { faqs } from "@/data/site";

export function Faq() {
  return (
    <div className="flex flex-col gap-2.5">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0} className="group overflow-hidden rounded-[14px] border border-line bg-surface">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-[17px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="shrink-0 text-2xl text-accent transition group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="px-6 pb-5 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
