"use client";

import type { ReasonCode, RoundChoice } from "@music/shared-types";
import { useState } from "react";
import { TAG_OPTIONS } from "../features/brief-workflow/constants";
import {
  usePairQuery,
  useSaveNotesMutation,
  useSessionQuery,
  useSimilarTracksQuery,
  useStreamBriefMutation,
  useSubmitRoundMutation,
  useSubmitSatisfactionMutation,
  useSubmitTagsMutation
} from "../lib/session-queries";
import { BriefCard } from "./session/brief-card";
import { RoundReasonsCard } from "./session/round-reasons-card";
import { PostRoundsStep } from "./session/post-rounds-step";
import { SessionHeader } from "./session/session-header";
import { SimilarTracksCard } from "./session/similar-tracks-card";
import { TagsSelectionStep } from "./session/tags-selection-step";
import { TrackPairCards } from "./session/track-pair-cards";

export function SessionWorkflow({ token }: { token: string }) {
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
    pair &&
    selectedChoice &&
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

  if (sessionQuery.isPending) {
    return (
      <main className="shell">
        <p>Starting session...</p>
      </main>
    );
  }

  return (
    <main className="shell flow-fade">
      <SessionHeader
        roundLabel={
          session ? `Round ${session.currentRound}/5` : "Session unavailable"
        }
      />

      {errorMessage ? <p className="error">{errorMessage}</p> : null}

      {session && !session.tagsSelected ? (
        <TagsSelectionStep
          selectedTags={selectedTags}
          onChangeTags={setSelectedTags}
          onContinue={handleSaveTags}
          isPending={submitTagsMutation.isPending}
          tagOptions={TAG_OPTIONS}
        />
      ) : null}

      {pair ? (
        <TrackPairCards
          pair={pair}
          selectedChoice={selectedChoice}
          onSelectChoice={setSelectedChoice}
        />
      ) : null}

      {pair ? (
        <RoundReasonsCard
          roundNumber={pair.round}
          selectedChoice={selectedChoice}
          selectedReasons={selectedReasons}
          onSelectChoice={setSelectedChoice}
          onChangeReasons={setSelectedReasons}
          onSubmit={handleSubmitRound}
          canSubmit={!!canSubmitRound}
          isPending={submitRoundMutation.isPending}
        />
      ) : null}

      {completed ? (
        <>
          <PostRoundsStep
            notes={notes}
            onChangeNotes={setNotes}
            onGenerateBrief={handleGenerateBrief}
            briefGenerating={streamBriefMutation.isPending}
            onFetchSimilarTracks={handleFetchSimilarTracks}
            similarTracksFetching={similarTracksQuery.isFetching}
            onSatisfaction={handleSatisfaction}
          />
          {brief ? <BriefCard brief={brief} /> : null}
          {similarTracks.length > 0 ? (
            <SimilarTracksCard tracks={similarTracks} />
          ) : null}
        </>
      ) : null}
    </main>
  );
}
