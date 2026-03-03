import { useLocation, useNavigate } from "react-router-dom";
import { THEME_IDS } from "./themes/registry";

export function ThemeSwitcher() {
  const navigate = useNavigate();
  const pathname = useLocation().pathname || "/";

  const segments = pathname.split("/").filter(Boolean);
  const currentFirst = segments[0] ?? "";
  const currentTheme = THEME_IDS.includes(currentFirst as (typeof THEME_IDS)[number])
    ? (currentFirst as (typeof THEME_IDS)[number])
    : null;

  function buildTarget(theme: (typeof THEME_IDS)[number]): string {
    if (segments.length >= 3 && segments[1] === "session") {
      const token = segments[2];
      return `/${theme}/session/${token}`;
    }
    if (pathname.startsWith("/session/") && !currentTheme) {
      return `/${theme}${pathname}`;
    }
    return `/${theme}`;
  }

  return (
    <div className="fixed bottom-4 right-4 z-[9999]">
      <div className="flex items-center gap-2 rounded-full border border-stroke bg-card px-3 py-2 shadow-card text-xs">
        <span className="text-[10px] uppercase tracking-[0.16em] text-ink-soft">
          Theme
        </span>
        {THEME_IDS.map((theme) => {
          const active = theme === currentTheme;
          return (
            <button
              key={theme}
              type="button"
              onClick={() => navigate(buildTarget(theme))}
              className={
                "rounded-full px-2.5 py-1 text-xs capitalize transition " +
                (active
                  ? "bg-accent text-white"
                  : "bg-transparent text-ink-soft hover:bg-stroke")
              }
            >
              {theme}
            </button>
          );
        })}
      </div>
    </div>
  );
}
