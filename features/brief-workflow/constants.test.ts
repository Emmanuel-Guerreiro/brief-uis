import { describe, expect, it } from "vitest";
import { TAG_OPTIONS } from "./constants";

describe("brief-workflow constants", () => {
  it("TAG_OPTIONS is a non-empty readonly array", () => {
    expect(Array.isArray(TAG_OPTIONS)).toBe(true);
    expect(TAG_OPTIONS.length).toBeGreaterThan(0);
  });

  it("TAG_OPTIONS contains expected tags from audit", () => {
    const expected = [
      "electronic",
      "indie",
      "cinematic",
      "organic",
      "uplifting",
      "minimal",
      "high-energy",
      "mid-tempo",
      "ambient",
      "emotive"
    ];
    expect(TAG_OPTIONS).toEqual(expected);
  });
});
