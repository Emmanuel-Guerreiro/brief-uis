import type {
  NextPairResponse,
  RoundChoiceInput,
  SessionState,
  SimilarTrackItem,
  TrackCardPayload,
} from "@music/shared-types";
import { REASON_OPTIONS } from "@music/shared-types";

// --- In-memory mock store ---

function tokenToSessionId(token: string): string {
  const n = token.split("").reduce((a, c) => ((a << 5) - a + c.charCodeAt(0)) | 0, 0);
  const hex = Math.abs(n).toString(16).padStart(12, "0").slice(-12);
  return `aaaaaaaa-bbbb-4ccc-dddd-${hex}`;
}

const PROJECT_ID = "00000000-0000-0000-0000-000000000001";

type SessionStoreState = {
  tagsSelected: boolean;
  currentRound: number;
};

const sessionStore = new Map<string, SessionStoreState>();

function getState(sessionId: string): SessionStoreState {
  let s = sessionStore.get(sessionId);
  if (!s) {
    s = { tagsSelected: false, currentRound: 0 };
    sessionStore.set(sessionId, s);
  }
  return s;
}

// --- Mock tracks (TrackCardPayload) ---

const MOCK_TRACKS: TrackCardPayload[] = [
  {
    id: "11111111-1111-4111-a111-111111111111",
    title: "Dawn Echoes",
    artist: "Luna Nova",
    genre: "Electronic",
    tags: ["cinematic", "uplifting"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    tempo: 120,
    energy: 0.8,
    valence: 0.7,
  },
  {
    id: "22222222-2222-4222-a222-222222222222",
    title: "Neon Pulse",
    artist: "Synth Wave",
    genre: "Synthwave",
    tags: ["electronic", "mid-tempo"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    tempo: 108,
    energy: 0.75,
    valence: 0.6,
  },
  {
    id: "33333333-3333-4333-a333-333333333333",
    title: "Soft Horizon",
    artist: "Ambient Field",
    genre: "Ambient",
    tags: ["ambient", "minimal"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    tempo: 90,
    energy: 0.4,
    valence: 0.5,
  },
  {
    id: "44444444-4444-4444-a444-444444444444",
    title: "Rising Tide",
    artist: "Ocean Drive",
    genre: "Indie",
    tags: ["indie", "emotive"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    tempo: 115,
    energy: 0.7,
    valence: 0.8,
  },
  {
    id: "55555555-5555-4555-a555-555555555555",
    title: "Circuit Breaker",
    artist: "Digital Pulse",
    genre: "Electronic",
    tags: ["high-energy", "electronic"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    tempo: 128,
    energy: 0.9,
    valence: 0.6,
  },
  {
    id: "66666666-6666-4666-a666-666666666666",
    title: "Quiet Storm",
    artist: "Velvet Room",
    genre: "Cinematic",
    tags: ["cinematic", "organic"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    tempo: 72,
    energy: 0.5,
    valence: 0.65,
  },
  {
    id: "77777777-7777-4777-a777-777777777777",
    title: "Midnight Run",
    artist: "Night Rider",
    genre: "Synthwave",
    tags: ["mid-tempo", "uplifting"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    tempo: 100,
    energy: 0.65,
    valence: 0.55,
  },
  {
    id: "88888888-8888-4888-a888-888888888888",
    title: "Fading Light",
    artist: "Dusk Collective",
    genre: "Ambient",
    tags: ["minimal", "emotive"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    tempo: 85,
    energy: 0.45,
    valence: 0.5,
  },
  {
    id: "99999999-9999-4999-a999-999999999999",
    title: "Peak Hour",
    artist: "Urban Flow",
    genre: "Electronic",
    tags: ["high-energy", "cinematic"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    tempo: 124,
    energy: 0.85,
    valence: 0.7,
  },
  {
    id: "aaaaaaaa-aaaa-4aaa-aaaa-aaaaaaaaaaaa",
    title: "Open Road",
    artist: "Horizon Line",
    genre: "Indie",
    tags: ["organic", "uplifting"],
    previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    tempo: 118,
    energy: 0.72,
    valence: 0.78,
  },
];

function getPairForRound(sessionId: string, round: number): { trackA: TrackCardPayload; trackB: TrackCardPayload } {
  const idx = (round - 1) * 2;
  const a = MOCK_TRACKS[idx % MOCK_TRACKS.length]!;
  const b = MOCK_TRACKS[(idx + 1) % MOCK_TRACKS.length]!;
  return { trackA: a, trackB: b };
}

const MOCK_BRIEF = `# Music Direction Brief (Mock)

## Sonic thesis
Preference leans toward **cinematic, mid-tempo** material with clear melodic hooks and a forward-moving energy. Avoid overly dense or static arrangements.

## Emotional keywords
Uplifting, hopeful, determined, expansive.

## Instrumentation
- Lead: synthesizers and pads preferred; acoustic elements as accent.
- Rhythm: electronic or hybrid drums; avoid purely organic drum kits.
- Avoid: heavy guitar, aggressive bass.

## Arrangement
- Build over the first 30–45 seconds to a clear first chorus or drop.
- Leave space in the mix; prefer clarity over layers.
- Consider a breakdown or strip-back moment before the final section.

## Do's and don'ts
- **Do:** Strong hook in the first 15 seconds, consistent groove, clear structure.
- **Don't:** Overly busy percussion, muddy low end, long intros without direction.

## Reference notes
Use the selected rounds as the primary reference; this brief is generated from your choices and is for demo purposes.
`;

const MOCK_SIMILAR_TRACKS: SimilarTrackItem[] = [
  { trackId: "11111111-1111-4111-a111-111111111111", title: "Dawn Echoes", artist: "Luna Nova", score: 0.92, reasons: ["Emotional tone", "Better energy"] },
  { trackId: "44444444-4444-4444-a444-444444444444", title: "Rising Tide", artist: "Ocean Drive", score: 0.88, reasons: ["Stronger hook", "Brand fit"] },
  { trackId: "66666666-6666-4666-a666-666666666666", title: "Quiet Storm", artist: "Velvet Room", score: 0.85, reasons: ["More cinematic", "Better instrumentation"] },
];

// --- Admin mock state ---

type MockProject = { id: string; name: string; brand_name: string; description?: string };
const adminProjects: MockProject[] = [
  { id: "proj-1", name: "Demo Project", brand_name: "Demo Brand", description: "Mock project for standalone UI" },
];
const adminSessions: Array<{ id: string; status: string; current_round: number; satisfaction_score?: number; started_at: string }> = [
  { id: "sess-mock-1", status: "COMPLETED", current_round: 5, satisfaction_score: 4, started_at: new Date().toISOString() },
];

// --- API implementation (same signatures as real api.ts) ---

export function startSession(token: string): Promise<SessionState> {
  const sessionId = tokenToSessionId(token);
  const state = getState(sessionId);
  return Promise.resolve({
    sessionId,
    projectId: PROJECT_ID,
    status: state.currentRound >= 5 ? "COMPLETED" : "IN_PROGRESS",
    currentRound: state.currentRound,
    tagsSelected: state.tagsSelected,
  });
}

export function submitTags(sessionId: string, _tags: string[]): Promise<{ ok: boolean }> {
  const state = getState(sessionId);
  state.tagsSelected = true;
  return Promise.resolve({ ok: true });
}

export function getNextPair(sessionId: string): Promise<NextPairResponse> {
  const state = getState(sessionId);
  const round = Math.min(state.currentRound + 1, 5);
  const { trackA, trackB } = getPairForRound(sessionId, round);
  return Promise.resolve({
    sessionId,
    round,
    trackA,
    trackB,
    reasons: REASON_OPTIONS.map((r) => ({ code: r.code, label: r.label, description: r.description })),
  });
}

export function submitRound(
  sessionId: string,
  input: RoundChoiceInput
): Promise<{ currentRound: number; status: string; confidence: number }> {
  const state = getState(sessionId);
  const nextRound = Math.min(state.currentRound + 1, 5);
  state.currentRound = nextRound;
  return Promise.resolve({
    currentRound: nextRound,
    status: nextRound >= 5 ? "COMPLETED" : "IN_PROGRESS",
    confidence: 0.9,
  });
}

export function saveNotes(_sessionId: string, _notes: string): Promise<{ ok: boolean }> {
  return Promise.resolve({ ok: true });
}

export async function streamBrief(_sessionId: string, onChunk: (chunk: string) => void): Promise<void> {
  const words = MOCK_BRIEF.split(/(\s+)/);
  for (let i = 0; i < words.length; i++) {
    onChunk(words[i]!);
    if (i % 8 === 0 && i > 0) {
      await new Promise((r) => setTimeout(r, 50));
    }
  }
}

export function getSimilarTracks(_sessionId: string): Promise<{ items: SimilarTrackItem[] }> {
  return Promise.resolve({ items: [...MOCK_SIMILAR_TRACKS] });
}

export function submitSatisfaction(_sessionId: string, _score: number): Promise<{ ok: boolean }> {
  return Promise.resolve({ ok: true });
}

export function bootstrapAdmin(_input: {
  name: string;
  email: string;
  password: string;
  secret: string;
}): Promise<{ ok: boolean }> {
  return Promise.resolve({ ok: true });
}

export function listProjects(): Promise<{
  projects: Array<{ id: string; name: string; brand_name: string; description?: string }>;
}> {
  return Promise.resolve({ projects: [...adminProjects] });
}

export function createProject(input: {
  name: string;
  brandName: string;
  description?: string;
  allowedTags: string[];
}): Promise<{ project: { id: string; name: string } }> {
  const id = `proj-${Date.now()}`;
  const project: MockProject = { id, name: input.name, brand_name: input.brandName };
  if (input.description !== undefined) project.description = input.description;
  adminProjects.push(project);
  return Promise.resolve({ project: { id, name: input.name } });
}

export function createAccessLink(projectId: string): Promise<{ url: string; expiresAt: string; linkId: string }> {
  const base = typeof window !== "undefined" ? window.location.origin : "http://localhost:5173";
  return Promise.resolve({
    url: `${base}/modern/session/mock-token-${projectId}`,
    expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    linkId: `link-${Date.now()}`,
  });
}

export function listProjectSessions(projectId: string): Promise<{
  sessions: Array<{
    id: string;
    status: string;
    current_round: number;
    satisfaction_score?: number;
    started_at: string;
  }>;
}> {
  return Promise.resolve({
    sessions: projectId ? [...adminSessions] : [],
  });
}

export function getSessionDetails(sessionId: string): Promise<{
  rounds: Array<{ round_no: number; choice: string; reasons: string[] }>;
  logs: Array<{ round_no: number; candidate_count: number }>;
  brief: string | null;
}> {
  return Promise.resolve({
    rounds: [
      { round_no: 1, choice: "A", reasons: ["STRONGER_HOOK"] },
      { round_no: 2, choice: "B", reasons: ["BETTER_ENERGY"] },
      { round_no: 3, choice: "A", reasons: ["EMOTIONAL_TONE"] },
      { round_no: 4, choice: "NEITHER", reasons: [] },
      { round_no: 5, choice: "B", reasons: ["BETTER_BRAND_FIT"] },
    ],
    logs: [1, 2, 3, 4, 5].map((r) => ({ round_no: r, candidate_count: 10 })),
    brief: MOCK_BRIEF,
  });
}
