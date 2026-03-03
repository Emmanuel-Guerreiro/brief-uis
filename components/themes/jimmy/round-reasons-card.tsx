"use client";

import { REASON_OPTIONS } from "@music/shared-types";
import type { RoundReasonsCardProps } from "../../session/interfaces";

export function JimmyRoundReasonsCard({
  roundNumber,
  selectedChoice,
  selectedReasons,
  onSelectChoice,
  onChangeReasons,
  onSubmit,
  canSubmit,
  isPending
}: RoundReasonsCardProps) {
  return (
    <section className="mt-6 rounded-[28px] bg-card px-6 py-5 shadow-md">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft">
          Why this round?
        </div>
        <button
          type="button"
          className={
            "rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition " +
            (selectedChoice === "NEITHER"
              ? "bg-accent-2 text-ink shadow-md"
              : "bg-bg text-ink-soft hover:text-ink")
          }
          onClick={() => onSelectChoice("NEITHER")}
        >
          Neither fits
        </button>
      </div>

      <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
        Pick up to two reasons
      </div>
      <div className="flex flex-wrap gap-3">
        {REASON_OPTIONS.map((reason) => {
          const active = selectedReasons.includes(reason.code);
          return (
            <button
              key={reason.code}
              type="button"
              disabled={selectedChoice === "NEITHER"}
              onClick={() => {
                if (selectedReasons.includes(reason.code)) {
                  onChangeReasons(selectedReasons.filter((c) => c !== reason.code));
                } else if (selectedReasons.length < 2) {
                  onChangeReasons([...selectedReasons, reason.code]);
                }
              }}
              className={
                "rounded-full border px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] transition " +
                (active
                  ? "border-accent bg-accent text-ink"
                  : "border-stroke bg-bg/40 hover:border-accent hover:text-ink")
              }
            >
              {reason.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          disabled={!canSubmit || isPending}
          onClick={() => void onSubmit()}
          className="rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md transition disabled:bg-accent/50 disabled:shadow-none"
        >
          {isPending ? "Locking…" : `Lock round ${roundNumber}`}
        </button>
      </div>
    </section>
  );
}

