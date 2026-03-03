"use client";

import type { SessionHeaderProps } from "../../session/interfaces";

export function MinimalistSessionHeader({ roundLabel }: SessionHeaderProps) {
  return (
    <header style={{ marginBottom: 12, borderBottom: "1px solid var(--stroke)", paddingBottom: 8 }}>
      <span style={{ fontSize: 12, color: "var(--ink-soft)" }}>Session</span>
      <div style={{ fontSize: 14, fontWeight: 600 }}>{roundLabel}</div>
    </header>
  );
}
