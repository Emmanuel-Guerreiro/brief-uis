"use client";

import type { RoundChoice } from "@music/shared-types";
import { useState } from "react";
import type { TrackPairCardsProps } from "../../session/interfaces";
import { MaximalistAudioPlayer } from "./audio-player";

export function MaximalistTrackPairCards({
  pair,
  selectedChoice,
  onSelectChoice
}: TrackPairCardsProps) {
  const [currentlyPlayingIndex, setCurrentlyPlayingIndex] = useState<number | null>(
    null
  );

  return (
    <section className="mt-5 grid gap-4 md:grid-cols-2">
      {[pair.trackA, pair.trackB].map((track, index) => {
        const choice: RoundChoice = index === 0 ? "A" : "B";
        const activeChoice = selectedChoice === choice;
        const isActivePlayer =
          currentlyPlayingIndex === null || currentlyPlayingIndex === index;

        return (
          <article
            key={track.id}
            className="relative flex flex-col border-2 border-stroke bg-bg px-5 py-4 text-ink shadow-card"
          >
            <div className="mb-2 flex items-baseline justify-between">
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                {track.title}
              </h2>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ink-soft">
                Track {choice}
              </span>
            </div>
            <div className="mb-3 text-sm text-ink-soft">{track.artist}</div>

            <MaximalistAudioPlayer
              src={track.previewUrl}
              label={track.title}
              isActive={isActivePlayer}
              onPlayExclusive={() => setCurrentlyPlayingIndex(index)}
            />

            <button
              type="button"
              onClick={() => onSelectChoice(choice)}
              className={
                "mt-auto border-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition " +
                (activeChoice
                  ? "border-accent bg-accent text-bg"
                  : "border-stroke bg-transparent text-ink hover:border-accent hover:text-accent")
              }
            >
              Choose direction {choice}
            </button>
          </article>
        );
      })}
    </section>
  );
}

