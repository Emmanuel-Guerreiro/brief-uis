"use client";

import type {
  NextPairResponse,
  ReasonCode,
  RoundChoice,
  SessionState,
  SimilarTrackItem
} from "@music/shared-types";
import { useState } from "react";
import {
  usePairQuery,
  useSaveNotesMutation,
  useSessionQuery,
  useSimilarTracksQuery,
  useStreamBriefMutation,
  useSubmitRoundMutation,
  useSubmitSatisfactionMutation,
  useSubmitTagsMutation
} from "../../lib/session-queries";

export interface BriefWorkflowState {
  /** Session from server; null while loading or on error. */
  session: SessionState | null;
  /** Current pair when in rounds; null otherwise. */
  pair: NextPairResponse | null;
  /** Similar tracks (after manual fetch). */
  similarTracks: SimilarTrackItem[];
  /** Session query loading. */
  isSessionPending: boolean;
  /** Derived: session completed (round 5 or status COMPLETED). */
  completed: boolean;
  /** Derived: can submit current round (choice + reasons when needed). */
  canSubmitRound: boolean;
  /** First error message from any query/mutation, or null. */
  errorMessage: string | null;
}

export interface BriefWorkflowActions {
  selectedTags: string[];
  setSelectedTags: (tags: string[] | ((prev: string[]) => string[])) => void;
  selectedChoice: RoundChoice | null;
  setSelectedChoice: (choice: RoundChoice | null) => void;
  selectedReasons: ReasonCode[];
  setSelectedReasons: (reasons: ReasonCode[] | ((prev: ReasonCode[]) => ReasonCode[])) => void;
  notes: string;
  setNotes: (notes: string | ((prev: string) => string)) => void;
  brief: string;
  handleSaveTags: () => Promise<void>;
  handleSubmitRound: () => Promise<void>;
  handleGenerateBrief: () => Promise<void>;
  handleFetchSimilarTracks: () => void;
  handleSatisfaction: (score: number) => Promise<void>;
  submitTagsPending: boolean;
  submitRoundPending: boolean;
  streamBriefPending: boolean;
  similarTracksFetching: boolean;
}

export interface UseBriefWorkflowLogicResult {
  state: BriefWorkflowState;
  actions: BriefWorkflowActions;
}

export function useBriefWorkflowLogic(token: string): UseBriefWorkflowLogicResult {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<RoundChoice | null>(null);
  const [selectedReasons, setSelectedReasons] = useState<ReasonCode[]>([]);
  const [notes, setNotes] = useState("");
  const [brief, setBrief] = useState("");

  const sessionQuery = useSessionQuery(token);
  const session = sessionQuery.data ?? null;
  const pairQuery = usePairQuery(session);
  const pair = pairQuery.data ?? null;
  const similarTracksQuery = useSimilarTracksQuery(session?.sessionId);
  const similarTracks = similarTracksQuery.data ?? [];

  const submitTagsMutation = useSubmitTagsMutation(token);
  const submitRoundMutation = useSubmitRoundMutation(token);
  const saveNotesMutation = useSaveNotesMutation();
  const streamBriefMutation = useStreamBriefMutation();
  const submitSatisfactionMutation = useSubmitSatisfactionMutation();

  const completed =
    session?.currentRound === 5 || session?.status === "COMPLETED";

  const canSubmitRound =
    !!pair &&
    selectedChoice !== null &&
    (selectedChoice === "NEITHER" || selectedReasons.length > 0);

  const error =
    sessionQuery.error ??
    submitTagsMutation.error ??
    submitRoundMutation.error ??
    saveNotesMutation.error ??
    streamBriefMutation.error ??
    similarTracksQuery.error ??
    submitSatisfactionMutation.error;
  const errorMessage =
    error instanceof Error ? error.message : error ? String(error) : null;

  async function handleSaveTags(): Promise<void> {
    if (!session || selectedTags.length === 0) return;
    try {
      await submitTagsMutation.mutateAsync({
        sessionId: session.sessionId,
        tags: selectedTags
      });
      setSelectedChoice(null);
      setSelectedReasons([]);
    } catch {
      // Error surfaced via submitTagsMutation.error
    }
  }

  async function handleSubmitRound(): Promise<void> {
    if (!session || !pair || !selectedChoice) return;
    try {
      await submitRoundMutation.mutateAsync({
        sessionId: session.sessionId,
        input: {
          round: pair.round,
          trackAId: pair.trackA.id,
          trackBId: pair.trackB.id,
          choice: selectedChoice,
          reasons: selectedChoice === "NEITHER" ? [] : selectedReasons
        }
      });
      setSelectedChoice(null);
      setSelectedReasons([]);
    } catch {
      // Error surfaced via submitRoundMutation.error
    }
  }

  async function handleGenerateBrief(): Promise<void> {
    if (!session) return;
    try {
      setBrief("");
      await saveNotesMutation.mutateAsync({
        sessionId: session.sessionId,
        notes
      });
      await streamBriefMutation.mutateAsync({
        sessionId: session.sessionId,
        onChunk: (chunk) => setBrief((prev) => prev + chunk)
      });
    } catch {
      // Error surfaced via mutation errors
    }
  }

  function handleFetchSimilarTracks(): void {
    if (session) {
      similarTracksQuery.refetch();
    }
  }

  async function handleSatisfaction(score: number): Promise<void> {
    if (!session) return;
    try {
      await submitSatisfactionMutation.mutateAsync({
        sessionId: session.sessionId,
        score
      });
    } catch {
      // Error surfaced via submitSatisfactionMutation.error
    }
  }

  return {
    state: {
      session,
      pair: pair ?? null,
      similarTracks: similarTracks ?? [],
      isSessionPending: sessionQuery.isPending,
      completed,
      canSubmitRound,
      errorMessage
    },
    actions: {
      selectedTags,
      setSelectedTags,
      selectedChoice,
      setSelectedChoice,
      selectedReasons,
      setSelectedReasons,
      notes,
      setNotes,
      brief,
      handleSaveTags,
      handleSubmitRound,
      handleGenerateBrief,
      handleFetchSimilarTracks,
      handleSatisfaction,
      submitTagsPending: submitTagsMutation.isPending,
      submitRoundPending: submitRoundMutation.isPending,
      streamBriefPending: streamBriefMutation.isPending,
      similarTracksFetching: similarTracksQuery.isFetching
    }
  };
}
