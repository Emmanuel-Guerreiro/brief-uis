/**
 * Domain constants for the brief workflow. Shared across all theme implementations.
 */

export const TAG_OPTIONS = [
  "electronic",
  "indie",
  "cinematic",
  "organic",
  "uplifting",
  "minimal",
  "high-energy",
  "mid-tempo",
  "ambient",
  "emotive"
] as const;

export type TagOption = (typeof TAG_OPTIONS)[number];
