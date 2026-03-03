import type { ComponentType } from "react";
import type {
  NextPairResponse,
  ReasonCode,
  RoundChoice,
  SimilarTrackItem
} from "@music/shared-types";

/** Props for the session header (round label only). */
export interface SessionHeaderProps {
  roundLabel: string;
}

/** Props for the tags selection step. */
export interface TagsSelectionStepProps {
  selectedTags: string[];
  onChangeTags: (tags: string[]) => void;
  onContinue: () => void;
  isPending: boolean;
  tagOptions: readonly string[];
}

/** Props for the track pair cards (A/B choice). */
export interface TrackPairCardsProps {
  pair: NextPairResponse;
  selectedChoice: RoundChoice | null;
  onSelectChoice: (choice: RoundChoice) => void;
}

/** Props for the round reasons card. */
export interface RoundReasonsCardProps {
  roundNumber: number;
  selectedChoice: RoundChoice | null;
  selectedReasons: ReasonCode[];
  onSelectChoice: (choice: RoundChoice) => void;
  onChangeReasons: (reasons: ReasonCode[]) => void;
  onSubmit: () => void;
  canSubmit: boolean;
  isPending: boolean;
}

/** Props for the post-rounds step (form only: notes, generate brief, fetch similar, satisfaction). Brief and similar tracks are rendered separately by the container. */
export interface PostRoundsStepProps {
  notes: string;
  onChangeNotes: (notes: string) => void;
  onGenerateBrief: () => void;
  briefGenerating: boolean;
  onFetchSimilarTracks: () => void;
  similarTracksFetching: boolean;
  onSatisfaction: (score: number) => void;
}

/** Props for the generated brief card. */
export interface BriefCardProps {
  brief: string;
}

/** Props for the similar tracks card. */
export interface SimilarTracksCardProps {
  tracks: SimilarTrackItem[];
}

/**
 * Contract for a theme's session UI. All step components must accept these props;
 * each theme provides its own implementation (styling/layout).
 */
export interface SessionUIKit {
  SessionHeader: ComponentType<SessionHeaderProps>;
  TagsSelectionStep: ComponentType<TagsSelectionStepProps>;
  TrackPairCards: ComponentType<TrackPairCardsProps>;
  RoundReasonsCard: ComponentType<RoundReasonsCardProps>;
  PostRoundsStep: ComponentType<PostRoundsStepProps>;
  BriefCard: ComponentType<BriefCardProps>;
  SimilarTracksCard: ComponentType<SimilarTracksCardProps>;
}
