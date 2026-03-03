import { describe, expect, it } from "vitest";
import { getSessionUI, isKnownTheme, THEME_IDS } from "./registry";

describe("theme registry", () => {
  it("THEME_IDS includes modern, minimalist and maximalist", () => {
    expect(THEME_IDS).toContain("modern");
    expect(THEME_IDS).toContain("minimalist");
    expect(THEME_IDS).toContain("maximalist");
  });

  it("isKnownTheme returns true for known themes", () => {
    expect(isKnownTheme("modern")).toBe(true);
    expect(isKnownTheme("minimalist")).toBe(true);
    expect(isKnownTheme("maximalist")).toBe(true);
    expect(isKnownTheme("MODERN")).toBe(true);
    expect(isKnownTheme("Minimalist")).toBe(true);
    expect(isKnownTheme("MAXIMALIST")).toBe(true);
  });

  it("isKnownTheme returns false for unknown themes", () => {
    expect(isKnownTheme("")).toBe(false);
    expect(isKnownTheme("session")).toBe(false);
  });

  it("getSessionUI returns a SessionUIKit for known themes", () => {
    const modern = getSessionUI("modern");
    expect(modern.SessionHeader).toBeDefined();
    expect(modern.TagsSelectionStep).toBeDefined();
    expect(modern.TrackPairCards).toBeDefined();
    expect(modern.RoundReasonsCard).toBeDefined();
    expect(modern.PostRoundsStep).toBeDefined();
    expect(modern.BriefCard).toBeDefined();
    expect(modern.SimilarTracksCard).toBeDefined();

    const minimalist = getSessionUI("minimalist");
    expect(minimalist.SessionHeader).toBeDefined();
    expect(minimalist.TagsSelectionStep).toBeDefined();
    expect(minimalist.TrackPairCards).toBeDefined();
    expect(minimalist.RoundReasonsCard).toBeDefined();
    expect(minimalist.PostRoundsStep).toBeDefined();
    expect(minimalist.BriefCard).toBeDefined();
    expect(minimalist.SimilarTracksCard).toBeDefined();

    const maximalist = getSessionUI("maximalist");
    expect(maximalist.SessionHeader).toBeDefined();
    expect(maximalist.TagsSelectionStep).toBeDefined();
    expect(maximalist.TrackPairCards).toBeDefined();
    expect(maximalist.RoundReasonsCard).toBeDefined();
    expect(maximalist.PostRoundsStep).toBeDefined();
    expect(maximalist.BriefCard).toBeDefined();
    expect(maximalist.SimilarTracksCard).toBeDefined();
  });

  it("getSessionUI throws for unknown theme", () => {
    expect(() => getSessionUI("unknown")).toThrow("Unknown theme");
    expect(() => getSessionUI("")).toThrow("Unknown theme");
  });
});
