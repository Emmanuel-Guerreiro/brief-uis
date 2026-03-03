"use client";

import type { RoundChoice } from "@music/shared-types";
import type { TrackPairCardsProps } from "../../session/interfaces";

export function MinimalistTrackPairCards({
  pair,
  selectedChoice,
  onSelectChoice
}: TrackPairCardsProps) {
  return (
    <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
      {[pair.trackA, pair.trackB].map((track, index) => {
        const choice: RoundChoice = index === 0 ? "A" : "B";
        const active = selectedChoice === choice;
        return (
          <article
            key={track.id}
            style={{
              padding: 12,
              border: "1px solid var(--stroke)",
              borderRadius: 8
            }}
          >
            <div style={{ fontWeight: 600, marginBottom: 4 }}>{track.title}</div>
            <div style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 8 }}>
              {track.artist}
            </div>
            <audio controls preload="none" src={track.previewUrl} style={{ width: "100%", marginBottom: 8 }} />
            <button
              type="button"
              className={active ? "alt" : "ghost"}
              onClick={() => onSelectChoice(choice)}
            >
              Choose {choice}
            </button>
          </article>
        );
      })}
    </section>
  );
}
