"use client";

import ReactMarkdown from "react-markdown";
import type { BriefCardProps } from "../../session/interfaces";

export function JimmyBriefCard({ brief }: BriefCardProps) {
  return (
    <article className="mt-5 rounded-[28px] bg-card px-6 py-5 shadow-md">
      <h2 className="text-lg font-extrabold tracking-tight text-ink">Your jammy brief</h2>
      <div className="markdown mt-3 text-sm text-ink-soft">
        <ReactMarkdown>{brief}</ReactMarkdown>
      </div>
    </article>
  );
}

