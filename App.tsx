import { useLocation, Outlet } from "react-router-dom";
import { ThemeSwitcher } from "./components/theme-switcher";
import { THEME_IDS } from "./components/themes/registry";

function getThemeFromPathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  const first = segments[0];
  if (first && THEME_IDS.includes(first as (typeof THEME_IDS)[number])) {
    return first;
  }
  return "modern";
}

export default function App() {
  const location = useLocation();
  const theme = getThemeFromPathname(location.pathname);

  return (
    <div data-theme={theme}>
      <Outlet />
      <ThemeSwitcher />
    </div>
  );
}
