import { describe, it } from "vitest";
import type { SessionUIKit } from "../session/ui-kit";
import { modernSessionUI } from "./modern";
import { minimalistSessionUI } from "./minimalist";
import { maximalistSessionUI } from "./maximalist";

/**
 * Type-level contract: each theme's export must satisfy SessionUIKit.
 * Runtime: we only assert that all required keys exist and are functions/components.
 */
function assertSessionUIKit(kit: SessionUIKit): void {
  const keys: (keyof SessionUIKit)[] = [
    "SessionHeader",
    "TagsSelectionStep",
    "TrackPairCards",
    "RoundReasonsCard",
    "PostRoundsStep",
    "BriefCard",
    "SimilarTracksCard"
  ];
  for (const key of keys) {
    if (typeof kit[key] !== "function" && typeof kit[key] !== "object") {
      throw new Error(`SessionUIKit.${key} must be a component`);
    }
  }
}

describe("SessionUIKit contract", () => {
  it("modern theme satisfies SessionUIKit", () => {
    assertSessionUIKit(modernSessionUI);
  });

  it("minimalist theme satisfies SessionUIKit", () => {
    assertSessionUIKit(minimalistSessionUI);
  });

  it("maximalist theme satisfies SessionUIKit", () => {
    assertSessionUIKit(maximalistSessionUI);
  });
});
