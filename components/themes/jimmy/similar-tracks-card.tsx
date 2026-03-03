"use client";

import type { SimilarTracksCardProps } from "../../session/interfaces";

export function JimmySimilarTracksCard({ tracks }: SimilarTracksCardProps) {
  return (
    <article className="mt-5 rounded-[28px] bg-card px-6 py-5 shadow-md">
      <h2 className="text-lg font-extrabold tracking-tight text-ink">Suggested tracks</h2>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        {tracks.map((track, index) => (
          <div
            key={track.trackId}
            className="rounded-3xl border border-stroke bg-bg/40 px-4 py-3 text-sm text-ink"
          >
            <div className="flex items-baseline justify-between gap-2">
              <strong className="text-sm">
                {index + 1}. {track.title}
              </strong>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-soft">
                {track.score.toFixed(3)}
              </span>
            </div>
            <div className="mt-1 text-xs text-ink-soft">{track.artist}</div>
            <div className="mt-2 text-[11px] text-ink-soft/90">
              {track.reasons.join(" • ")}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

