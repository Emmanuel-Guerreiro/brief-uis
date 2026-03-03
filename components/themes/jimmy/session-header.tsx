"use client";

import type { SessionHeaderProps } from "../../session/interfaces";

export function JimmySessionHeader({ roundLabel }: SessionHeaderProps) {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[32px] bg-card px-6 py-4 shadow-md">
      <div>
        <div className="text-xs font-semibold uppercase tracking-[0.22em] text-ink-soft">
          Session
        </div>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink">
          A sweet, secret brief.
        </h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white">
          {roundLabel}
        </span>
        <span className="rounded-full border border-stroke bg-accent/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
          Let&apos;s jam
        </span>
      </div>
    </header>
  );
}

