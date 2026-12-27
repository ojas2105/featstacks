"use client";

import { useState } from "react";

const VIDEO = process.env.NEXT_PUBLIC_INTRO_VIDEO_URL;

export function IntroVideo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} data-track="intro_video" className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl px-4 font-semibold text-text">
        <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-lime text-[13px] text-lime-ink" aria-hidden>▶</span>
        Watch 30-sec intro
      </button>
      {open && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-black/80 p-4" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="Intro video" className="w-full max-w-[760px] overflow-hidden rounded-[18px] border border-line2 bg-surface" onClick={(e) => e.stopPropagation()}>
            {VIDEO ? (
              <video src={VIDEO} controls autoPlay playsInline className="aspect-video w-full bg-black" />
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-3.5 bg-bg2 p-6 text-center">
                <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-lime text-2xl text-lime-ink" aria-hidden>▶</span>
                <p className="font-display text-[22px] text-ink">&quot;Hi, I&apos;m Ojas&quot;</p>
                <p className="max-w-[420px] text-sm text-muted">Intro video coming soon.</p>
              </div>
            )}
            <div className="flex justify-end p-3.5">
              <button type="button" onClick={() => setOpen(false)} className="min-h-11 rounded-[10px] border border-line2 px-4 font-semibold text-text">Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
