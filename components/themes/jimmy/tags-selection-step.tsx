"use client";

import type { TagsSelectionStepProps } from "../../session/interfaces";

export function JimmyTagsSelectionStep({
  selectedTags,
  onChangeTags,
  onContinue,
  isPending,
  tagOptions
}: TagsSelectionStepProps) {
  return (
    <section className="mt-2 rounded-[28px] bg-card px-6 py-5 shadow-md">
      <h2 className="text-lg font-extrabold tracking-tight text-ink">Pick your flavor</h2>
      <p className="mt-1 text-sm text-ink-soft">
        Choose a few tags so we know what kind of jam you&apos;re after.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        {tagOptions.map((tag) => {
          const active = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() =>
                onChangeTags(
                  active ? selectedTags.filter((t) => t !== tag) : [...selectedTags, tag]
                )
              }
              className={
                "rounded-full border px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition " +
                (active
                  ? "border-accent bg-accent text-ink shadow-sm"
                  : "border-stroke bg-bg/40 hover:border-accent hover:text-ink")
              }
            >
              {tag}
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex gap-3">
        <button
          type="button"
          disabled={selectedTags.length === 0 || isPending}
          onClick={() => void onContinue()}
          className="rounded-full bg-accent px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-md transition disabled:bg-accent/50 disabled:shadow-none"
        >
          {isPending ? "Mixing…" : "Start tasting"}
        </button>
      </div>
    </section>
  );
}

