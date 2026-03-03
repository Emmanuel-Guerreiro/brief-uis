"use client";

import { getSessionUI } from "../../components/themes/registry";
import { TAG_OPTIONS } from "./constants";
import { useBriefWorkflowLogic } from "./use-brief-workflow-logic";

export interface SessionWorkflowContainerProps {
  token: string;
  theme: string;
}

export function SessionWorkflowContainer({ token, theme }: SessionWorkflowContainerProps) {
  const ui = getSessionUI(theme);
  const { state, actions } = useBriefWorkflowLogic(token);
  const {
    SessionHeader,
    TagsSelectionStep,
    TrackPairCards,
    RoundReasonsCard,
    PostRoundsStep,
    BriefCard,
    SimilarTracksCard
  } = ui;

  if (state.isSessionPending) {
    return (
      <div className="flow-fade animate-in">
        <p>Starting session...</p>
      </div>
    );
  }

  const roundLabel = state.session
    ? `Round ${state.session.currentRound}/5`
    : "Session unavailable";

  return (
    <div className="flow-fade">
      <div className="animate-in-up stagger-1">
        <SessionHeader roundLabel={roundLabel} />
      </div>

      {state.errorMessage ? (
        <p className="error">{state.errorMessage}</p>
      ) : null}

      {state.session && !state.session.tagsSelected ? (
        <div className="animate-in stagger-1">
          <TagsSelectionStep
            selectedTags={actions.selectedTags}
            onChangeTags={actions.setSelectedTags}
            onContinue={actions.handleSaveTags}
            isPending={actions.submitTagsPending}
            tagOptions={TAG_OPTIONS}
          />
        </div>
      ) : null}

      {state.pair ? (
        <div className="animate-in stagger-2" key={state.pair.round}>
          <TrackPairCards
            pair={state.pair}
            selectedChoice={actions.selectedChoice}
            onSelectChoice={actions.setSelectedChoice}
          />
        </div>
      ) : null}

      {state.pair ? (
        <div className="animate-in stagger-3" key={`reasons-${state.pair.round}`}>
          <RoundReasonsCard
            roundNumber={state.pair.round}
            selectedChoice={actions.selectedChoice}
            selectedReasons={actions.selectedReasons}
            onSelectChoice={actions.setSelectedChoice}
            onChangeReasons={actions.setSelectedReasons}
            onSubmit={actions.handleSubmitRound}
            canSubmit={state.canSubmitRound}
            isPending={actions.submitRoundPending}
          />
        </div>
      ) : null}

      {state.completed ? (
        <>
          <div className="animate-in-up stagger-1">
            <PostRoundsStep
              notes={actions.notes}
              onChangeNotes={actions.setNotes}
              onGenerateBrief={actions.handleGenerateBrief}
              briefGenerating={actions.streamBriefPending}
              onFetchSimilarTracks={actions.handleFetchSimilarTracks}
              similarTracksFetching={actions.similarTracksFetching}
              onSatisfaction={actions.handleSatisfaction}
            />
          </div>
          {actions.brief ? (
            <div className="animate-in stagger-2">
              <BriefCard brief={actions.brief} />
            </div>
          ) : null}
          {state.similarTracks.length > 0 ? (
            <div className="animate-in stagger-3">
              <SimilarTracksCard tracks={state.similarTracks} />
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
