import type { SessionUIKit } from "../../session/ui-kit";
import { MaximalistBriefCard } from "./brief-card";
import { MaximalistRoundReasonsCard } from "./round-reasons-card";
import { MaximalistPostRoundsStep } from "./post-rounds-step";
import { MaximalistSessionHeader } from "./session-header";
import { MaximalistSimilarTracksCard } from "./similar-tracks-card";
import { MaximalistTagsSelectionStep } from "./tags-selection-step";
import { MaximalistTrackPairCards } from "./track-pair-cards";

export const maximalistSessionUI: SessionUIKit = {
  SessionHeader: MaximalistSessionHeader,
  TagsSelectionStep: MaximalistTagsSelectionStep,
  TrackPairCards: MaximalistTrackPairCards,
  RoundReasonsCard: MaximalistRoundReasonsCard,
  PostRoundsStep: MaximalistPostRoundsStep,
  BriefCard: MaximalistBriefCard,
  SimilarTracksCard: MaximalistSimilarTracksCard
};

