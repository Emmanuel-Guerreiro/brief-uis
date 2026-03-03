"use client";

import ReactMarkdown from "react-markdown";
import type { BriefCardProps } from "../../session/interfaces";

export function MaximalistBriefCard({ brief }: BriefCardProps) {
  return (
    <article className="mt-4 border-2 border-stroke bg-bg px-5 py-4 text-ink shadow-card">
      <h2 className="mb-2 font-display text-base font-bold uppercase tracking-[0.16em]">
        Generated brief
      </h2>
      <div className="prose prose-invert max-w-none text-sm">
        <ReactMarkdown>{brief}</ReactMarkdown>
      </div>
    </article>
  );
}

