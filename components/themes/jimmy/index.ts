import type { SessionUIKit } from "../../session/ui-kit";
import { JimmyBriefCard } from "./brief-card";
import { JimmyRoundReasonsCard } from "./round-reasons-card";
import { JimmyPostRoundsStep } from "./post-rounds-step";
import { JimmySessionHeader } from "./session-header";
import { JimmySimilarTracksCard } from "./similar-tracks-card";
import { JimmyTagsSelectionStep } from "./tags-selection-step";
import { JimmyTrackPairCards } from "./track-pair-cards";

export const jimmySessionUI: SessionUIKit = {
  SessionHeader: JimmySessionHeader,
  TagsSelectionStep: JimmyTagsSelectionStep,
  TrackPairCards: JimmyTrackPairCards,
  RoundReasonsCard: JimmyRoundReasonsCard,
  PostRoundsStep: JimmyPostRoundsStep,
  BriefCard: JimmyBriefCard,
  SimilarTracksCard: JimmySimilarTracksCard
};

