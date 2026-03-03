"use client";

import type { SimilarTracksCardProps } from "../../session/interfaces";

export function MinimalistSimilarTracksCard({ tracks }: SimilarTracksCardProps) {
  return (
    <article style={{ marginTop: 12, padding: 12, border: "1px solid var(--stroke)", borderRadius: 8 }}>
      <h2 style={{ fontSize: 14, marginBottom: 8 }}>Similar Tracks</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {tracks.map((track, i) => (
          <div
            key={track.trackId}
            style={{ paddingTop: i > 0 ? 8 : 0, borderTop: i > 0 ? "1px solid var(--stroke)" : "none" }}
          >
            <strong>{i + 1}. {track.title}</strong>
            <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>{track.artist}</div>
            <div style={{ fontSize: 11, marginTop: 2 }}>
              {track.score.toFixed(3)} · {track.reasons.join(", ")}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
