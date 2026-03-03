"use client";

import type { TagsSelectionStepProps } from "../../session/interfaces";

export function MinimalistTagsSelectionStep({
  selectedTags,
  onChangeTags,
  onContinue,
  isPending,
  tagOptions
}: TagsSelectionStepProps) {
  return (
    <section style={{ padding: 16, border: "1px solid var(--stroke)", borderRadius: 8 }}>
      <h2 style={{ fontSize: 16, marginBottom: 8 }}>Tags</h2>
      <p style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 12 }}>
        Select tags for your direction.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
        {tagOptions.map((tag) => {
          const active = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              className={active ? "alt" : "ghost"}
              onClick={() =>
                onChangeTags(
                  active ? selectedTags.filter((t) => t !== tag) : [...selectedTags, tag]
                )
              }
            >
              {tag}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        disabled={selectedTags.length === 0 || isPending}
        onClick={() => void onContinue()}
      >
        Continue
      </button>
    </section>
  );
}
