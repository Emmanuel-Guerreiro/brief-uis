"use client";

import type { SessionHeaderProps } from "../../session/interfaces";

export function MaximalistSessionHeader({ roundLabel }: SessionHeaderProps) {
  return (
    <header className="mb-6 flex items-center justify-between">
      <div>
        <div className="text-[11px] uppercase tracking-[0.2em] text-ink-soft">
          Client Session
        </div>
        <h1
          className="mt-2 font-display text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-tight text-ink"
          style={{ letterSpacing: "-0.04em" }}
        >
          Change your
          <br />
          music potential
        </h1>
      </div>
      <div className="relative flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-bg shadow-card">
          {roundLabel}
        </div>
      </div>
    </header>
  );
}

