/**
 * Session UI kit contract. Theme implementations satisfy this interface.
 * Use getSessionUI(theme) from components/themes/registry to resolve a concrete kit.
 */
export type { SessionUIKit } from "./interfaces";
export type {
  SessionHeaderProps,
  TagsSelectionStepProps,
  TrackPairCardsProps,
  RoundReasonsCardProps,
  PostRoundsStepProps,
  BriefCardProps,
  SimilarTracksCardProps
} from "./interfaces";
