import { describe, expect, it } from "vitest";

/**
 * Pure derivation tests for workflow rules (no React/hooks).
 * Matches BRIEF_WORKFLOW_AUDIT: completed and canSubmitRound.
 */
function isCompleted(currentRound: number, status: string): boolean {
  return currentRound === 5 || status === "COMPLETED";
}

function canSubmitRound(
  hasPair: boolean,
  selectedChoice: string | null,
  selectedReasons: unknown[]
): boolean {
  return (
    !!hasPair &&
    selectedChoice !== null &&
    (selectedChoice === "NEITHER" || selectedReasons.length > 0)
  );
}

describe("workflow logic derivation", () => {
  describe("isCompleted", () => {
    it("returns true when currentRound is 5", () => {
      expect(isCompleted(5, "IN_PROGRESS")).toBe(true);
    });

    it("returns true when status is COMPLETED", () => {
      expect(isCompleted(3, "COMPLETED")).toBe(true);
    });

    it("returns false when round < 5 and status not COMPLETED", () => {
      expect(isCompleted(4, "IN_PROGRESS")).toBe(false);
      expect(isCompleted(0, "IN_PROGRESS")).toBe(false);
    });
  });

  describe("canSubmitRound", () => {
    it("returns false when no pair", () => {
      expect(canSubmitRound(false, "A", [])).toBe(false);
    });

    it("returns false when no choice", () => {
      expect(canSubmitRound(true, null, [])).toBe(false);
    });

    it("returns true when choice is NEITHER (reasons not required)", () => {
      expect(canSubmitRound(true, "NEITHER", [])).toBe(true);
    });

    it("returns false when choice is A but no reasons", () => {
      expect(canSubmitRound(true, "A", [])).toBe(false);
    });

    it("returns true when choice is A and has at least one reason", () => {
      expect(canSubmitRound(true, "A", ["STRONGER_HOOK"])).toBe(true);
      expect(canSubmitRound(true, "B", ["BETTER_ENERGY"])).toBe(true);
    });
  });
});
