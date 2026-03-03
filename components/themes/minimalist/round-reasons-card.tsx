"use client";

import { REASON_OPTIONS } from "@music/shared-types";
import type { RoundReasonsCardProps } from "../../session/interfaces";

export function MinimalistRoundReasonsCard({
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
    <section style={{ marginTop: 16, padding: 12, border: "1px solid var(--stroke)", borderRadius: 8 }}>
      <button
        type="button"
        className={selectedChoice === "NEITHER" ? "alt" : "ghost"}
        onClick={() => onSelectChoice("NEITHER")}
        style={{ marginBottom: 8 }}
      >
        Neither
      </button>
      <div style={{ fontSize: 11, color: "var(--ink-soft)", marginBottom: 6 }}>Reasons</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 12 }}>
        {REASON_OPTIONS.map((r) => {
          const active = selectedReasons.includes(r.code);
          return (
            <button
              key={r.code}
              type="button"
              className={active ? "alt" : "ghost"}
              disabled={selectedChoice === "NEITHER"}
              onClick={() => {
                if (selectedReasons.includes(r.code)) {
                  onChangeReasons(selectedReasons.filter((c) => c !== r.code));
                } else if (selectedReasons.length < 2) {
                  onChangeReasons([...selectedReasons, r.code]);
                }
              }}
            >
              {r.label}
            </button>
          );
        })}
      </div>
      <button type="button" disabled={!canSubmit || isPending} onClick={() => void onSubmit()}>
        Submit Round {roundNumber}
      </button>
    </section>
  );
}
