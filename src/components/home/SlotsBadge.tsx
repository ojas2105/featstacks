"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

const month = () => new Date().toLocaleString("en-US", { month: "long" });
const noop = () => () => {};

export function SlotsBadge() {
  const m = useSyncExternalStore(noop, month, () => "");
  return (
    <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-good-line bg-good-bg px-3.5 py-2 text-sm font-semibold text-good-text">
      <span className="h-2 w-2 animate-pulse-dot rounded-full bg-good" aria-hidden />
      {site.slots} project slots open{m ? ` for ${m}` : " this month"}
    </p>
  );
}

export function OfferEnd() {
  const v = useSyncExternalStore(noop, () => {
    const d = new Date();
    const end = new Date(d.getFullYear(), d.getMonth() + 1, 0);
    return end.toLocaleString("en-US", { month: "long", day: "numeric" });
  }, () => "the end of this month");
  return <>{v}</>;
}
