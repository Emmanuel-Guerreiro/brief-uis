"use client";

import ReactMarkdown from "react-markdown";
import type { BriefCardProps } from "../../session/interfaces";

export function MinimalistBriefCard({ brief }: BriefCardProps) {
  return (
    <article style={{ marginTop: 12, padding: 12, border: "1px solid var(--stroke)", borderRadius: 8 }}>
      <h2 style={{ fontSize: 14, marginBottom: 8 }}>Brief</h2>
      <div className="markdown">
        <ReactMarkdown>{brief}</ReactMarkdown>
      </div>
    </article>
  );
}
