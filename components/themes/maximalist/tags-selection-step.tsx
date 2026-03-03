"use client";

import type { TagsSelectionStepProps } from "../../session/interfaces";

export function MaximalistTagsSelectionStep({
  selectedTags,
  onChangeTags,
  onContinue,
  isPending,
  tagOptions
}: TagsSelectionStepProps) {
  return (
    <section className="mt-4 border border-stroke bg-bg/40 px-6 py-5">
      <h2 className="font-display text-lg font-bold uppercase tracking-[0.16em] text-ink">
        Direction tags
      </h2>
      <p className="mt-2 max-w-xl text-[13px] text-ink-soft">
        Choose a bold direction for this brief. We&apos;ll use these tags to curate the
        first listening round.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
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
                "border-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition " +
                (active
                  ? "border-accent bg-accent text-bg"
                  : "border-stroke bg-transparent text-ink-soft hover:border-accent hover:text-ink")
              }
            >
              {tag}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          disabled={selectedTags.length === 0 || isPending}
          onClick={() => void onContinue()}
          className="border-2 border-ink bg-ink px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-bg transition disabled:border-ink-soft disabled:bg-ink-soft disabled:text-bg/70"
        >
          {isPending ? "Locking in…" : "Start round one"}
        </button>
      </div>
    </section>
  );
}

