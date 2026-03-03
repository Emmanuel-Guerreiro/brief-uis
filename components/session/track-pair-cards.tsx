import type { NextPairResponse, RoundChoice } from "@music/shared-types";

type Props = {
  pair: NextPairResponse;
  selectedChoice: RoundChoice | null;
  onSelectChoice: (choice: RoundChoice) => void;
};

export function TrackPairCards({
  pair,
  selectedChoice,
  onSelectChoice
}: Props) {
  return (
    <section className="grid two" style={{ marginTop: 20 }}>
      {[pair.trackA, pair.trackB].map((track, index) => {
        const choice: RoundChoice = index === 0 ? "A" : "B";
        const active = selectedChoice === choice;
        return (
          <article key={track.id} className="card">
            <h2 className="track-title">{track.title}</h2>
            <div className="track-subtitle">{track.artist}</div>
            <audio
              controls
              preload="none"
              src={track.previewUrl}
              style={{ width: "100%", marginBottom: 12 }}
            />
            <button
              type="button"
              className={active ? "alt" : "ghost"}
              onClick={() => onSelectChoice(choice)}
            >
              Choose Track {choice}
            </button>
          </article>
        );
      })}
    </section>
  );
}
