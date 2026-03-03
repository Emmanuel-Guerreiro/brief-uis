# Brief Workflow — State & Actions Audit

Frozen snapshot of SessionWorkflow behavior for refactor parity. Do not change behavior without updating this doc.

## Input
- **token** (string): URL param; drives `useSessionQuery(token)` and all mutations that need sessionId.

## Local UI State (useState)
| State              | Type                    | Reset / Notes |
|--------------------|-------------------------|----------------|
| selectedTags       | string[]                | Cleared implicitly on step change via re-render; reset to [] after handleSaveTags success. |
| selectedChoice     | RoundChoice \| null     | Reset to null after handleSaveTags and handleSubmitRound success. |
| selectedReasons    | ReasonCode[]           | Reset to [] after handleSaveTags and handleSubmitRound success. |
| notes              | string                 | Persists until generate brief; not cleared after save. |
| brief              | string                 | Set to "" at start of handleGenerateBrief; appended via onChunk. |

## Server/Query State (React Query)
- **session**: from `useSessionQuery(token)`; SessionState \| null.
- **pair**: from `usePairQuery(session)`; enabled when session exists, tagsSelected, currentRound < 5.
- **similarTracks**: from `useSimilarTracksQuery(session?.sessionId)`; enabled: false (manual refetch only).

## Derived
- **completed**: `session?.currentRound === 5 || session?.status === "COMPLETED"`.
- **canSubmitRound**: `pair && selectedChoice && (selectedChoice === "NEITHER" || selectedReasons.length > 0)`.
- **errorMessage**: first of sessionQuery.error, submitTagsMutation.error, submitRoundMutation.error, saveNotesMutation.error, streamBriefMutation.error, similarTracksQuery.error, submitSatisfactionMutation.error; string or null.

## Actions (handlers)
1. **handleSaveTags**: guard session + selectedTags.length > 0 → submitTagsMutation.mutateAsync({ sessionId, tags }) → on success set selectedChoice null, selectedReasons [].
2. **handleSubmitRound**: guard session + pair + selectedChoice → submitRoundMutation.mutateAsync({ sessionId, input: { round, trackAId, trackBId, choice, reasons } }) → on success set selectedChoice null, selectedReasons [].
3. **handleGenerateBrief**: guard session → setBrief("") → saveNotesMutation.mutateAsync({ sessionId, notes }) then streamBriefMutation.mutateAsync({ sessionId, onChunk }) appending to brief.
4. **handleFetchSimilarTracks**: if session → similarTracksQuery.refetch().
5. **handleSatisfaction(score)**: guard session → submitSatisfactionMutation.mutateAsync({ sessionId, score }).

## Render Gates
- **Loading**: if sessionQuery.isPending → shell + "Starting session...".
- **Tags step**: session && !session.tagsSelected → TagsSelectionStep.
- **Pair + reasons**: pair truthy → TrackPairCards and RoundReasonsCard both rendered.
- **Post-rounds**: completed → PostRoundsStep (notes, brief, similarTracks, satisfaction).

## Domain Constants (move to shared)
- Tag options (currently in tags-selection-step): electronic, indie, cinematic, organic, uplifting, minimal, high-energy, mid-tempo, ambient, emotive.
- Reason options: from @music/shared-types REASON_OPTIONS (used in round-reasons-card).
