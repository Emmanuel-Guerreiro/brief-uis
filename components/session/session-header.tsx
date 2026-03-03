export function SessionHeader({ roundLabel }: { roundLabel: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <div>
        <div className="label">Client Listening Session</div>
        <h1 style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)" }}>Music Direction Intake</h1>
      </div>
      <div className="pill">{roundLabel}</div>
    </div>
  );
}
