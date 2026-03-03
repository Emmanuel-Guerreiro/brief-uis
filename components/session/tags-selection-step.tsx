import type { TagsSelectionStepProps } from "./interfaces";

export function TagsSelectionStep({
  selectedTags,
  onChangeTags,
  onContinue,
  isPending,
  tagOptions
}: TagsSelectionStepProps) {
  return (
    <section className="card">
      <h2 style={{ marginBottom: 12 }}>Choose initial tags</h2>
      <p style={{ color: "var(--ink-soft)" }}>
        Select tags that describe your target direction. These tags define the first candidate pool.
      </p>
      <div style={{ marginTop: 16 }}>
        {tagOptions.map((tag) => {
          const active = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              className={active ? "alt" : "ghost"}
              style={{ marginRight: 8, marginBottom: 8 }}
              onClick={() => {
                onChangeTags(
                  active
                    ? selectedTags.filter((entry) => entry !== tag)
                    : [...selectedTags, tag]
                );
              }}
            >
              {tag}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: 14 }}>
        <button
          type="button"
          disabled={selectedTags.length === 0 || isPending}
          onClick={() => void onContinue()}
        >
          Continue to Round 1
        </button>
      </div>
    </section>
  );
}
