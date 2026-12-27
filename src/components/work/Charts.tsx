import type { ReactNode } from "react";

const label = { fill: "var(--soft)", fontSize: 13, fontFamily: "Inter Variable, sans-serif" } as const;
const value = { fill: "var(--ink)", fontSize: 14, fontWeight: 700, fontFamily: "Space Grotesk Variable, sans-serif" } as const;

export function ChartPanel({ title, sub, source, children, legend }: { title: string; sub: string; source: string; children: ReactNode; legend?: boolean }) {
  return (
    <figure className="m-0 rounded-[20px] border border-line bg-surface p-6">
      <figcaption className="mb-4">
        <p className="font-display text-[19px] font-semibold text-ink">{title}</p>
        <p className="mt-1 text-[13px] text-muted">{sub}</p>
      </figcaption>
      {legend && (
        <p className="mb-3.5 flex gap-4 text-[13px] text-soft">
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-faint" />Before</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-good" />After</span>
        </p>
      )}
      {children}
      <p className="mt-3.5 text-xs text-faint">{source}</p>
    </figure>
  );
}

function Bar({ x, y, w, h, fill, title }: { x: number; y: number; w: number; h: number; fill: string; title: string }) {
  return (
    <g className="transition-opacity hover:opacity-75">
      <title>{title}</title>
      <rect x={x} y={y} width={w} height={h} rx={4} fill={fill} />
    </g>
  );
}

export function CwvChart() {
  const yb = (v: number) => 180 - 1.6 * v;
  const bars = [{ x: 110, v: 68, c: "var(--faint)", l: "Before", t: "68" }, { x: 250, v: 85, c: "var(--good)", l: "After", t: "85+" }];
  return (
    <svg viewBox="0 0 400 214" role="img" aria-label="Core Web Vitals score: 68 before, 85 or more after" className="h-auto w-full">
      {[0, 25, 50, 75, 100].map((t) => (
        <g key={t}><line x1={50} x2={370} y1={yb(t)} y2={yb(t)} stroke="var(--line)" /><text x={42} y={yb(t) + 4} textAnchor="end" style={{ ...label, fontSize: 11, fill: "var(--faint)" }}>{t}</text></g>
      ))}
      <line x1={50} x2={370} y1={180} y2={180} stroke="var(--line2)" />
      {bars.map((b) => (
        <g key={b.l}>
          <Bar x={b.x} y={yb(b.v)} w={72} h={180 - yb(b.v)} fill={b.c} title={`${b.l}: Core Web Vitals score ${b.t}`} />
          <text x={b.x + 36} y={yb(b.v) - 8} textAnchor="middle" style={{ ...value, fontSize: 15 }}>{b.t}</text>
          <text x={b.x + 36} y={200} textAnchor="middle" style={label}>{b.l}</text>
        </g>
      ))}
    </svg>
  );
}

export function LoadChart() {
  const rows = [{ y: 30, l: "Before", v: 100, c: "var(--faint)", t: "100" }, { y: 90, l: "After", v: 32.5, c: "var(--good)", t: "30–35" }];
  return (
    <svg viewBox="0 0 420 140" role="img" aria-label="Relative load time: 100 before, 30 to 35 after" className="h-auto w-full">
      <line x1={64} x2={64} y1={16} y2={132} stroke="var(--line2)" />
      {rows.map((r) => (
        <g key={r.l}>
          <text x={0} y={r.y + 18} style={label}>{r.l}</text>
          <Bar x={64} y={r.y} w={3 * r.v} h={28} fill={r.c} title={`${r.l}: relative load time ${r.t} (before = 100)`} />
          <text x={64 + 3 * r.v + 8} y={r.y + 19} style={value}>{r.t}</text>
        </g>
      ))}
    </svg>
  );
}

export function RatingsChart() {
  const data = [[5, 25], [4, 0], [3, 0], [2, 1], [1, 0]];
  return (
    <svg viewBox="0 0 360 180" role="img" aria-label="SureCookie WordPress.org ratings: 25 five-star, 1 two-star" className="h-auto w-full">
      {data.map(([st, n], i) => {
        const y = 10 + i * 34;
        const w = 10.4 * n;
        return (
          <g key={st}>
            <text x={0} y={y + 16} style={label}>{st} ★</text>
            <rect x={56} y={y} width={262} height={22} rx={4} fill="var(--surface2)" />
            {n > 0 && <Bar x={56} y={y} w={w} h={22} fill={st === 5 ? "var(--good)" : "var(--faint)"} title={`${st} stars: ${n} reviews`} />}
            <text x={n ? 56 + w + 8 : 64} y={y + 16} style={{ ...label, fill: "var(--ink)", fontWeight: 600 }}>{n}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function CareerChart() {
  const x0 = 150, x1 = 830, n = 40;
  const X = (m: number) => x0 + ((x1 - x0) * m) / n;
  const rows = [
    { y: 40, name: "Hummingbird Web", tip: "Sep 2023 – May 2025", detail: "WP Cookie Consent, WPEKA SaaS", a: 0, b: 21, c: "var(--faint)" },
    { y: 96, name: "Brainstorm Force", tip: "Aug 2025 – Present", detail: "SureCookie, SureCookie Library", a: 23, b: 40, c: "var(--good)" },
  ];
  return (
    <svg viewBox="0 0 840 180" role="img" aria-label="Career timeline: Hummingbird Web Solutions Sep 2023 to May 2025, Brainstorm Force Aug 2025 to present" className="h-auto w-full">
      {[[4, "Jan 2024"], [16, "Jan 2025"], [28, "Jan 2026"], [39, "Dec 2026"]].map(([m, l]) => (
        <g key={l as string}><line x1={X(m as number)} x2={X(m as number)} y1={20} y2={150} stroke="var(--line)" /><text x={X(m as number)} y={168} textAnchor="middle" style={{ ...label, fontSize: 11, fill: "var(--faint)" }}>{l}</text></g>
      ))}
      {rows.map((r) => (
        <g key={r.name}>
          <text x={0} y={r.y + 20} style={{ ...label, fill: "var(--ink)", fontWeight: 600, fontSize: 14 }}>{r.name}</text>
          <Bar x={X(r.a)} y={r.y} w={X(r.b) - X(r.a)} h={30} fill={r.c} title={`${r.name}: ${r.tip} · ${r.detail}`} />
          <text x={X(r.a) + 10} y={r.y + 20} style={{ fill: "#0a0c11", fontSize: 12, fontWeight: 600, fontFamily: "Inter Variable, sans-serif" }}>{r.tip}</text>
        </g>
      ))}
    </svg>
  );
}
