"use client";

import type { RoundChoice } from "@music/shared-types";
import type { TrackPairCardsProps } from "../../session/interfaces";
import { JimmyAudioPlayer } from "./audio-player";
import { useState } from "react";

export function JimmyTrackPairCards({
  pair,
  selectedChoice,
  onSelectChoice
}: TrackPairCardsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="mt-6 grid gap-5 md:grid-cols-2">
      {[pair.trackA, pair.trackB].map((track, index) => {
        const choice: RoundChoice = index === 0 ? "A" : "B";
        const isSelected = selectedChoice === choice;
        const isActivePlayer = activeIndex === null || activeIndex === index;

        return (
          <article
            key={track.id}
            className="flex flex-col rounded-[32px] bg-card px-5 py-5 shadow-md"
          >
            <div className="mb-2 flex items-baseline justify-between">
              <h2 className="text-xl font-extrabold tracking-tight text-ink">{track.title}</h2>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                Track {choice}
              </span>
            </div>
            <div className="mb-2 text-sm text-ink-soft">{track.artist}</div>

            <JimmyAudioPlayer
              src={track.previewUrl}
              label={track.title}
              isActive={isActivePlayer}
              onPlayExclusive={() => setActiveIndex(index)}
            />

            <button
              type="button"
              onClick={() => onSelectChoice(choice)}
              className={
                "mt-4 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition " +
                (isSelected
                  ? "bg-accent text-white shadow-md"
                  : "bg-ink text-white hover:bg-ink/90")
              }
            >
              Choose {choice}
            </button>
          </article>
        );
      })}
    </section>
  );
}

