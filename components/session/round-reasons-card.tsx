import {
  REASON_OPTIONS,
  type ReasonCode,
  type RoundChoice
} from "@music/shared-types";

type Props = {
  roundNumber: number;
  selectedChoice: RoundChoice | null;
  selectedReasons: ReasonCode[];
  onSelectChoice: (choice: RoundChoice) => void;
  onChangeReasons: (reasons: ReasonCode[]) => void;
  onSubmit: () => void;
  canSubmit: boolean;
  isPending: boolean;
};

export function RoundReasonsCard({
  roundNumber,
  selectedChoice,
  selectedReasons,
  onSelectChoice,
  onChangeReasons,
  onSubmit,
  canSubmit,
  isPending
}: Props) {
  return (
    <section className="card" style={{ marginTop: 20 }}>
      <div style={{ marginBottom: 8 }}>
        <button
          type="button"
          className={selectedChoice === "NEITHER" ? "alt" : "ghost"}
          onClick={() => onSelectChoice("NEITHER")}
        >
          Neither direction fits
        </button>
      </div>

      <div className="label" style={{ marginBottom: 8 }}>
        Why this choice?
      </div>
      <div>
        {REASON_OPTIONS.map((reason) => {
          const active = selectedReasons.includes(reason.code);
          return (
            <button
              key={reason.code}
              type="button"
              className={active ? "alt" : "ghost"}
              style={{ marginRight: 8, marginBottom: 8 }}
              onClick={() => {
                if (selectedReasons.includes(reason.code)) {
                  onChangeReasons(selectedReasons.filter((c) => c !== reason.code));
                } else if (selectedReasons.length < 2) {
                  onChangeReasons([...selectedReasons, reason.code]);
                }
              }}
              disabled={selectedChoice === "NEITHER"}
            >
              {reason.label}
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: 16 }}>
        <button
          type="button"
          disabled={!canSubmit || isPending}
          onClick={() => void onSubmit()}
        >
          Submit Round {roundNumber}
        </button>
      </div>
    </section>
  );
}
