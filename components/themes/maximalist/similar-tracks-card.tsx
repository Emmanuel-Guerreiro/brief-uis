"use client";

import type { SimilarTracksCardProps } from "../../session/interfaces";

export function MaximalistSimilarTracksCard({ tracks }: SimilarTracksCardProps) {
  if (!tracks.length) return null;

  return (
    <article className="mt-4 border-2 border-stroke bg-bg px-5 py-4 text-ink shadow-card">
      <h2 className="mb-2 font-display text-base font-bold uppercase tracking-[0.16em]">
        Similar tracks
      </h2>
      <div className="flex flex-col gap-3">
        {tracks.map((track, index) => (
          <div
            key={track.trackId}
            className="border-t border-stroke pt-3 first:border-t-0 first:pt-0"
          >
            <div className="flex items-baseline justify-between gap-3">
              <strong className="text-sm">
                {index + 1}. {track.title}
              </strong>
              <span className="text-[11px] uppercase tracking-[0.16em] text-ink-soft">
                {track.score.toFixed(3)}
              </span>
            </div>
            <div className="text-[13px] text-ink-soft">{track.artist}</div>
            {track.reasons.length ? (
              <div className="mt-1 text-[11px] text-ink-soft">
                {track.reasons.join(" · ")}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </article>
  );
}

