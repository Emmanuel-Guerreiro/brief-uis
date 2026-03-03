import type { SessionUIKit } from "../../session/ui-kit";
import { MinimalistBriefCard } from "./brief-card";
import { MinimalistRoundReasonsCard } from "./round-reasons-card";
import { MinimalistPostRoundsStep } from "./post-rounds-step";
import { MinimalistSessionHeader } from "./session-header";
import { MinimalistSimilarTracksCard } from "./similar-tracks-card";
import { MinimalistTagsSelectionStep } from "./tags-selection-step";
import { MinimalistTrackPairCards } from "./track-pair-cards";

export const minimalistSessionUI: SessionUIKit = {
  SessionHeader: MinimalistSessionHeader,
  TagsSelectionStep: MinimalistTagsSelectionStep,
  TrackPairCards: MinimalistTrackPairCards,
  RoundReasonsCard: MinimalistRoundReasonsCard,
  PostRoundsStep: MinimalistPostRoundsStep,
  BriefCard: MinimalistBriefCard,
  SimilarTracksCard: MinimalistSimilarTracksCard
};
