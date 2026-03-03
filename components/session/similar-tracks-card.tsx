import type { SimilarTrackItem } from "@music/shared-types";

type Props = {
  tracks: SimilarTrackItem[];
};

export function SimilarTracksCard({ tracks }: Props) {
  return (
    <article className="card">
      <h2 style={{ marginBottom: 10 }}>Top Similar Tracks</h2>
      <div className="grid">
        {tracks.map((track, index) => (
          <div
            key={track.trackId}
            style={{ borderTop: "1px solid var(--stroke)", paddingTop: 10 }}
          >
            <strong>
              {index + 1}. {track.title}
            </strong>
            <div style={{ color: "var(--ink-soft)" }}>{track.artist}</div>
            <div style={{ fontSize: 13, marginTop: 4 }}>
              Score: {track.score.toFixed(3)} | {track.reasons.join(" | ")}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
