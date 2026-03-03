import type { PostRoundsStepProps } from "./interfaces";

export function PostRoundsStep({
  notes,
  onChangeNotes,
  onGenerateBrief,
  briefGenerating,
  onFetchSimilarTracks,
  similarTracksFetching,
  onSatisfaction
}: PostRoundsStepProps) {
  return (
    <section className="grid" style={{ marginTop: 20 }}>
      <article className="card">
        <h2 style={{ marginBottom: 8 }}>Additional Notes</h2>
        <textarea
          value={notes}
          onChange={(e) => onChangeNotes(e.target.value)}
          rows={4}
          placeholder="Optional context for tone, usage, brand language, or exclusions."
        />
        <div style={{ display: "flex", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => void onGenerateBrief()}
            disabled={briefGenerating}
          >
            {briefGenerating ? "Generating Brief..." : "Generate AI Brief"}
          </button>
          <button
            type="button"
            className="alt"
            onClick={() => onFetchSimilarTracks()}
            disabled={similarTracksFetching}
          >
            Happy with this direction? Start looking for music
          </button>
        </div>
        <div style={{ marginTop: 12 }}>
          <span className="label">Satisfaction</span>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                className="ghost"
                type="button"
                onClick={() => void onSatisfaction(value)}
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
