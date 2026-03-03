"use client";

import type { PostRoundsStepProps } from "../../session/interfaces";

export function JimmyPostRoundsStep({
  notes,
  onChangeNotes,
  onGenerateBrief,
  briefGenerating,
  onFetchSimilarTracks,
  similarTracksFetching,
  onSatisfaction
}: PostRoundsStepProps) {
  return (
    <section className="mt-6">
      <article className="rounded-[28px] bg-card px-6 py-5 shadow-md">
        <h2 className="text-lg font-extrabold tracking-tight text-ink">Final notes</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Add any extra context so we can spread the brief just right.
        </p>
        <textarea
          value={notes}
          onChange={(e) => onChangeNotes(e.target.value)}
          rows={4}
          className="mt-3 w-full rounded-2xl border border-stroke bg-bg/40 px-4 py-3 text-sm text-ink outline-none focus:border-accent"
          placeholder="Optional details about tone, usage, or anything we should avoid."
        />

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void onGenerateBrief()}
            disabled={briefGenerating}
            className="rounded-full bg-accent px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-md transition disabled:bg-accent/50 disabled:shadow-none"
          >
            {briefGenerating ? "Stirring up your brief…" : "Generate sweet brief"}
          </button>
          <button
            type="button"
            onClick={() => onFetchSimilarTracks()}
            disabled={similarTracksFetching}
            className="rounded-full bg-accent-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink shadow-sm disabled:bg-accent-2/50"
          >
            {similarTracksFetching ? "Finding tracks…" : "Find tasty tracks"}
          </button>
        </div>

        <div className="mt-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
            How yummy was this?
          </div>
          <div className="mt-2 flex gap-2">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => void onSatisfaction(value)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stroke bg-bg/60 text-xs font-semibold text-ink hover:border-accent"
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

