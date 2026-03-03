import { createBrowserRouter, Navigate, useParams } from "react-router-dom";
import App from "./App";
import { isKnownTheme } from "./components/themes/registry";
import { ThemeShell } from "./components/theme-shell";
import { TokenEntry } from "./components/token-entry";
import { AdminDashboard } from "./components/admin-dashboard";
import { SessionWorkflowContainer } from "./features/brief-workflow/session-workflow-container";

function HomePage() {
  return (
    <ThemeShell theme="modern">
      <div className="label">Inference-First Music Intake</div>
      <h1 style={{ fontSize: "clamp(2rem, 6vw, 4.2rem)", marginBottom: 14 }}>
        Replace vague music feedback with guided listening decisions.
      </h1>
      <p style={{ maxWidth: 700, color: "var(--ink-soft)", marginBottom: 26 }}>
        Five A/B rounds capture real preference signals and generate a
        professional brief with instrument, arrangement, and direction
        constraints your team can act on.
      </p>
      <TokenEntry />
    </ThemeShell>
  );
}

function ThemeLandingWrapper() {
  const { theme } = useParams<{ theme: string }>();
  if (!theme || !isKnownTheme(theme)) {
    return <Navigate to="/" replace />;
  }
  const basePath = `/${theme}`;
  return (
    <ThemeShell theme={theme}>
      <div className="label">Theme: {theme}</div>
      <h1 style={{ fontSize: "clamp(1.7rem, 4vw, 2.8rem)", marginBottom: 14 }}>
        Music Direction Intake
      </h1>
      <p style={{ maxWidth: 700, color: "var(--ink-soft)", marginBottom: 26 }}>
        Enter your session token to start the brief flow with the {theme} UI.
      </p>
      <TokenEntry basePath={basePath} />
    </ThemeShell>
  );
}

function ThemeSessionWrapper() {
  const { theme, token } = useParams<{ theme: string; token: string }>();
  if (!theme || !isKnownTheme(theme) || !token) {
    return <Navigate to="/" replace />;
  }
  return (
    <ThemeShell theme={theme}>
      <SessionWorkflowContainer token={token} theme={theme} />
    </ThemeShell>
  );
}

function SessionOnlyWrapper() {
  const { token } = useParams<{ token: string }>();
  if (!token) {
    return <Navigate to="/" replace />;
  }
  return (
    <ThemeShell theme="modern">
      <SessionWorkflowContainer token={token} theme="modern" />
    </ThemeShell>
  );
}

function AdminPage() {
  return <AdminDashboard />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "admin", element: <AdminPage /> },
      { path: "session/:token", element: <SessionOnlyWrapper /> },
      { path: ":theme", element: <ThemeLandingWrapper /> },
      { path: ":theme/session/:token", element: <ThemeSessionWrapper /> },
    ],
  },
]);
