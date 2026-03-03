"use client";

import type { PostRoundsStepProps } from "../../session/interfaces";

export function MinimalistPostRoundsStep({
  notes,
  onChangeNotes,
  onGenerateBrief,
  briefGenerating,
  onFetchSimilarTracks,
  similarTracksFetching,
  onSatisfaction
}: PostRoundsStepProps) {
  return (
    <section style={{ marginTop: 16 }}>
      <div style={{ padding: 12, border: "1px solid var(--stroke)", borderRadius: 8 }}>
        <h2 style={{ fontSize: 14, marginBottom: 6 }}>Notes</h2>
        <textarea
          value={notes}
          onChange={(e) => onChangeNotes(e.target.value)}
          rows={3}
          placeholder="Optional notes"
          style={{ width: "100%", marginBottom: 8, padding: 8 }}
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
          <button
            type="button"
            onClick={() => void onGenerateBrief()}
            disabled={briefGenerating}
          >
            {briefGenerating ? "Generating…" : "Generate Brief"}
          </button>
          <button
            type="button"
            className="alt"
            onClick={() => onFetchSimilarTracks()}
            disabled={similarTracksFetching}
          >
            Find similar tracks
          </button>
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-soft)", marginBottom: 4 }}>Satisfaction</div>
        <div style={{ display: "flex", gap: 4 }}>
          {[1, 2, 3, 4, 5].map((v) => (
            <button key={v} type="button" className="ghost" onClick={() => void onSatisfaction(v)}>
              {v}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
