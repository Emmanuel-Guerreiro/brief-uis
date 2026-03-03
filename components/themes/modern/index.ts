import type { SessionUIKit } from "../../session/ui-kit";
import { BriefCard } from "../../session/brief-card";
import { RoundReasonsCard } from "../../session/round-reasons-card";
import { PostRoundsStep } from "../../session/post-rounds-step";
import { SessionHeader } from "../../session/session-header";
import { SimilarTracksCard } from "../../session/similar-tracks-card";
import { TagsSelectionStep } from "../../session/tags-selection-step";
import { TrackPairCards } from "../../session/track-pair-cards";

export const modernSessionUI: SessionUIKit = {
  SessionHeader,
  TagsSelectionStep,
  TrackPairCards,
  RoundReasonsCard,
  PostRoundsStep,
  BriefCard,
  SimilarTracksCard,
};
