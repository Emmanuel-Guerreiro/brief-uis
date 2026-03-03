"use client";

import type { PostRoundsStepProps } from "../../session/interfaces";

export function MaximalistPostRoundsStep({
  notes,
  onChangeNotes,
  onGenerateBrief,
  briefGenerating,
  onFetchSimilarTracks,
  similarTracksFetching,
  onSatisfaction
}: PostRoundsStepProps) {
  return (
    <section className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1.3fr)]">
      <article className="border-2 border-stroke bg-bg px-5 py-4 text-ink shadow-card">
        <h2 className="font-display text-lg font-bold uppercase tracking-[0.16em]">
          Final notes
        </h2>
        <p className="mt-2 text-[13px] text-ink-soft">
          Capture any extra direction we should respect in the brief: language, usage, or
          exclusions.
        </p>
        <textarea
          value={notes}
          onChange={(e) => onChangeNotes(e.target.value)}
          rows={4}
          className="mt-3 w-full border-2 border-stroke bg-transparent px-3 py-2 text-sm text-ink outline-none focus:border-accent"
          placeholder="Optional context for tone, usage, brand language, or exclusions."
        />
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void onGenerateBrief()}
            disabled={briefGenerating}
            className="border-2 border-ink bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-bg transition disabled:border-ink-soft disabled:bg-ink-soft disabled:text-bg/70"
          >
            {briefGenerating ? "Generating brief…" : "Generate AI brief"}
          </button>
          <button
            type="button"
            className="border-2 border-accent-2 bg-accent-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-bg transition disabled:border-ink-soft disabled:bg-ink-soft"
            onClick={() => onFetchSimilarTracks()}
            disabled={similarTracksFetching}
          >
            Start looking for tracks
          </button>
        </div>
        <div className="mt-4">
          <span className="text-[11px] uppercase tracking-[0.18em] text-ink-soft">
            Satisfaction
          </span>
          <div className="mt-2 flex gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => void onSatisfaction(value)}
                className="h-8 w-8 border-2 border-stroke bg-transparent text-xs font-semibold text-ink hover:border-accent"
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}

