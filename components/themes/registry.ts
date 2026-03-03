import type { SessionUIKit } from "../session/ui-kit";
import { modernSessionUI } from "./modern";
import { minimalistSessionUI } from "./minimalist";
import { maximalistSessionUI } from "./maximalist";
import { jimmySessionUI } from "./jimmy";

export const THEME_IDS = ["modern", "minimalist", "maximalist", "jimmy"] as const;
export type ThemeId = (typeof THEME_IDS)[number];

const registry: Record<ThemeId, SessionUIKit> = {
  modern: modernSessionUI,
  minimalist: minimalistSessionUI,
  maximalist: maximalistSessionUI,
  jimmy: jimmySessionUI
};

export function getSessionUI(theme: string): SessionUIKit {
  const id = theme.toLowerCase() as ThemeId;
  const ui = registry[id];
  if (!ui) {
    throw new Error(`Unknown theme: ${theme}. Supported: ${THEME_IDS.join(", ")}`);
  }
  return ui;
}

export function isKnownTheme(theme: string): theme is ThemeId {
  return THEME_IDS.includes(theme.toLowerCase() as ThemeId);
}
