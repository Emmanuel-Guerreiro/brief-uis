/**
 * Local copy of types and constants used by web-vite (no Zod, no workspace dependency).
 * Matches packages/shared-types surface used by this app.
 */

export const REASON_CODES = [
  "STRONGER_HOOK",
  "BETTER_ENERGY",
  "EMOTIONAL_TONE",
  "BETTER_RHYTHM",
  "BETTER_TEMPO",
  "BETTER_INSTRUMENTATION",
  "BETTER_VOCAL_STYLE",
  "BETTER_PRODUCTION",
  "MORE_CINEMATIC",
  "MORE_MINIMAL",
  "BETTER_BUILD",
  "BETTER_BRAND_FIT"
] as const;

export type ReasonCode = (typeof REASON_CODES)[number];

export const REASON_OPTIONS: ReadonlyArray<{
  code: ReasonCode;
  label: string;
  description: string;
}> = [
  { code: "STRONGER_HOOK", label: "Stronger hook", description: "The core melodic idea is more memorable." },
  { code: "BETTER_ENERGY", label: "Better energy", description: "Energy level better matches the target direction." },
  { code: "EMOTIONAL_TONE", label: "Emotional tone", description: "Emotional feel is closer to brand intent." },
  { code: "BETTER_RHYTHM", label: "Better rhythm", description: "Groove and pulse felt more aligned." },
  { code: "BETTER_TEMPO", label: "Better tempo", description: "Pace felt closer to the desired movement." },
  {
    code: "BETTER_INSTRUMENTATION",
    label: "Instrumentation",
    description: "Instrument palette was a better fit."
  },
  { code: "BETTER_VOCAL_STYLE", label: "Vocal style", description: "Vocal presence/treatment is preferable." },
  { code: "BETTER_PRODUCTION", label: "Production", description: "Mix and texture quality matched better." },
  { code: "MORE_CINEMATIC", label: "More cinematic", description: "Felt more cinematic and expansive." },
  { code: "MORE_MINIMAL", label: "More minimal", description: "Cleaner and less busy sound." },
  { code: "BETTER_BUILD", label: "Better progression", description: "Arrangement arc builds in a better way." },
  { code: "BETTER_BRAND_FIT", label: "Brand fit", description: "Overall closer to brand personality." }
] as const;

export type RoundChoice = "A" | "B" | "NEITHER";

export interface TrackCardPayload {
  id: string;
  title: string;
  artist: string;
  genre: string;
  tags: string[];
  previewUrl: string;
  tempo: number;
  energy: number;
  valence: number;
}

export type SessionStatus = "IN_PROGRESS" | "COMPLETED" | "EXPIRED" | "PAUSED";

export interface SessionState {
  sessionId: string;
  projectId: string;
  status: SessionStatus;
  currentRound: number;
  tagsSelected: boolean;
}

export interface NextPairResponse {
  sessionId: string;
  round: number;
  trackA: TrackCardPayload;
  trackB: TrackCardPayload;
  reasons: Array<{ code: ReasonCode; label: string; description: string }>;
}

export interface RoundChoiceInput {
  round: number;
  trackAId: string;
  trackBId: string;
  choice: RoundChoice;
  reasons: ReasonCode[];
  latencyMs?: number;
}

export interface SimilarTrackItem {
  trackId: string;
  title: string;
  artist: string;
  score: number;
  reasons: string[];
}
