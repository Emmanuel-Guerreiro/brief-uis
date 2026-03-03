"use client";

import type {
  RoundChoiceInput,
  SessionState,
  SimilarTrackItem
} from "@music/shared-types";
import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseMutationOptions,
  type UseQueryOptions
} from "@tanstack/react-query";
import {
  getNextPair,
  getSimilarTracks,
  saveNotes,
  startSession,
  streamBrief,
  submitRound,
  submitSatisfaction,
  submitTags
} from "./api";

export const sessionKeys = {
  all: ["session"] as const,
  detail: (token: string) => ["session", token] as const,
  pair: (sessionId: string) => ["pair", sessionId] as const,
  similarTracks: (sessionId: string) => ["similarTracks", sessionId] as const
};

export function useSessionQuery(
  token: string,
  options?: Omit<UseQueryOptions<SessionState>, "queryKey" | "queryFn">
) {
  return useQuery({
    queryKey: sessionKeys.detail(token),
    queryFn: () => startSession(token),
    enabled: !!token,
    staleTime: Infinity,
    ...options
  });
}

export function usePairQuery(
  session: SessionState | null | undefined,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getNextPair>>>,
    "queryKey" | "queryFn" | "enabled"
  >
) {
  const enabled =
    !!session?.sessionId &&
    session.tagsSelected &&
    session.currentRound < 5;

  return useQuery({
    queryKey: sessionKeys.pair(session?.sessionId ?? ""),
    queryFn: () => getNextPair(session!.sessionId),
    enabled,
    ...options
  });
}

export function useSimilarTracksQuery(
  sessionId: string | null | undefined,
  options?: Omit<
    UseQueryOptions<SimilarTrackItem[]>,
    "queryKey" | "queryFn" | "enabled"
  >
) {
  return useQuery({
    queryKey: sessionKeys.similarTracks(sessionId ?? ""),
    queryFn: () =>
      getSimilarTracks(sessionId!).then((r) => r.items),
    enabled: false,
    ...options
  });
}

export function useSubmitTagsMutation(
  token: string,
  options?: UseMutationOptions<
    { ok: boolean },
    Error,
    { sessionId: string; tags: string[] }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ sessionId, tags }: { sessionId: string; tags: string[] }) =>
      submitTags(sessionId, tags),
    onSuccess: (_, { sessionId }) => {
      const prev = queryClient.getQueryData<SessionState>(
        sessionKeys.detail(token)
      );
      if (prev) {
        queryClient.setQueryData<SessionState>(sessionKeys.detail(token), {
          ...prev,
          tagsSelected: true
        });
      }
      queryClient.invalidateQueries({ queryKey: sessionKeys.pair(sessionId) });
    },
    ...options
  });
}

export function useSubmitRoundMutation(
  token: string,
  options?: UseMutationOptions<
    { currentRound: number; status: string; confidence: number },
    Error,
    { sessionId: string; input: RoundChoiceInput }
  >
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      sessionId,
      input
    }: {
      sessionId: string;
      input: RoundChoiceInput;
    }) => submitRound(sessionId, input),
    onSuccess: (data, { sessionId }) => {
      const prev = queryClient.getQueryData<SessionState>(
        sessionKeys.detail(token)
      );
      if (prev) {
        queryClient.setQueryData<SessionState>(sessionKeys.detail(token), {
          ...prev,
          currentRound: data.currentRound,
          status: data.status as SessionState["status"]
        });
      }
      queryClient.invalidateQueries({ queryKey: sessionKeys.pair(sessionId) });
    },
    ...options
  });
}

export function useSaveNotesMutation(
  options?: UseMutationOptions<{ ok: boolean }, Error, { sessionId: string; notes: string }>
) {
  return useMutation({
    mutationFn: ({ sessionId, notes }: { sessionId: string; notes: string }) =>
      saveNotes(sessionId, notes),
    ...options
  });
}

export function useStreamBriefMutation(
  options?: UseMutationOptions<
    void,
    Error,
    { sessionId: string; onChunk: (chunk: string) => void }
  >
) {
  return useMutation({
    mutationFn: ({
      sessionId,
      onChunk
    }: {
      sessionId: string;
      onChunk: (chunk: string) => void;
    }) => streamBrief(sessionId, onChunk),
    ...options
  });
}

export function useSubmitSatisfactionMutation(
  options?: UseMutationOptions<{ ok: boolean }, Error, { sessionId: string; score: number }>
) {
  return useMutation({
    mutationFn: ({
      sessionId,
      score
    }: {
      sessionId: string;
      score: number;
    }) => submitSatisfaction(sessionId, score),
    ...options
  });
}
