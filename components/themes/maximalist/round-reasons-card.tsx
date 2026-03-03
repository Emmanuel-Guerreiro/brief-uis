"use client";

import { REASON_OPTIONS } from "@music/shared-types";
import type { RoundReasonsCardProps } from "../../session/interfaces";

export function MaximalistRoundReasonsCard({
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
    <section className="mt-5 border-2 border-stroke bg-bg px-5 py-4 text-ink shadow-card">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-[11px] uppercase tracking-[0.2em] text-ink-soft">
          Round {roundNumber} rationale
        </div>
        <button
          type="button"
          className={
            "border-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition " +
            (selectedChoice === "NEITHER"
              ? "border-accent-2 bg-accent-2 text-bg"
              : "border-stroke bg-transparent text-ink-soft hover:border-accent-2 hover:text-accent-2")
          }
          onClick={() => onSelectChoice("NEITHER")}
        >
          Neither fits
        </button>
      </div>

      <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-ink-soft">
        Why this choice?
      </div>
      <div className="flex flex-wrap gap-2">
        {REASON_OPTIONS.map((reason) => {
          const active = selectedReasons.includes(reason.code);
          return (
            <button
              key={reason.code}
              type="button"
              className={
                "border-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition " +
                (active
                  ? "border-accent bg-accent text-bg"
                  : "border-stroke bg-transparent text-ink-soft hover:border-accent hover:text-ink")
              }
              disabled={selectedChoice === "NEITHER"}
              onClick={() => {
                if (selectedReasons.includes(reason.code)) {
                  onChangeReasons(selectedReasons.filter((c) => c !== reason.code));
                } else if (selectedReasons.length < 2) {
                  onChangeReasons([...selectedReasons, reason.code]);
                }
              }}
            >
              {reason.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <button
          type="button"
          disabled={!canSubmit || isPending}
          onClick={() => void onSubmit()}
          className="border-2 border-ink bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-bg transition disabled:border-ink-soft disabled:bg-ink-soft disabled:text-bg/70"
        >
          {isPending ? "Submitting…" : `Lock round ${roundNumber}`}
        </button>
      </div>
    </section>
  );
}

