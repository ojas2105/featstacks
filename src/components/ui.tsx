import Link from "next/link";
import type { ReactNode } from "react";
import clsx from "clsx";

export function Container({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={clsx("mx-auto max-w-[1200px] px-6", className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-2.5 font-mono text-sm text-accent">{children}</p>;
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={clsx("font-display text-4xl font-bold tracking-tight text-ink md:text-[44px] md:leading-[1.1]", className)}>{children}</h2>;
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={clsx("text-[17px] leading-relaxed text-muted", className)}>{children}</p>;
}

export const cardClass = "rounded-[18px] border border-line bg-surface";

export function Card({ children, className, hover = true }: { children: ReactNode; className?: string; hover?: boolean }) {
  return <div className={clsx(cardClass, hover && "card-hover", className)}>{children}</div>;
}

type BtnProps = { href: string; children: ReactNode; variant?: "primary" | "light" | "ghost" | "lime"; className?: string; download?: boolean; track?: string };

export function Button({ href, children, variant = "primary", className, download, track }: BtnProps) {
  const styles = {
    primary: "bg-brand text-brand-ink",
    light: "bg-invert text-invert-ink",
    ghost: "border border-line2 text-text",
    lime: "bg-lime text-lime-ink",
  }[variant];
  const cls = clsx("inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 font-semibold no-underline transition-transform hover:-translate-y-0.5", styles, className);
  const external = href.startsWith("http") || href.startsWith("mailto:") || download;
  if (external) return <a href={href} className={cls} download={download || undefined} data-track={track}>{children}</a>;
  return <Link href={href} className={cls} data-track={track}>{children}</Link>;
}

export function PageIntro({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <div className="border-b border-line bg-bg2">
      <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-[72px]">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="mb-3.5 font-display text-5xl font-bold leading-[1.05] tracking-tight text-ink md:text-[56px]">{title}</h1>
        <p className="max-w-[700px] text-[19px] leading-relaxed text-muted">{sub}</p>
      </div>
    </div>
  );
}

export function Tag({ children, tone = "accent" }: { children: ReactNode; tone?: "accent" | "lime" | "good" }) {
  const t = { accent: "bg-chip text-accent", lime: "bg-lime text-lime-ink", good: "border border-good-line bg-good-bg text-good-text" }[tone];
  return <span className={clsx("inline-block rounded-md px-2.5 py-1 text-xs font-semibold", t)}>{children}</span>;
}
