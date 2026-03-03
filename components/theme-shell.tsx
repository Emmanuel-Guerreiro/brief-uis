import type { ReactNode } from "react";

type ThemeShellProps = {
  theme?: string;
  children: ReactNode;
};

export function ThemeShell({ theme = "modern", children }: ThemeShellProps) {
  const normalized = theme.toLowerCase();

  if (normalized === "maximalist") {
    // Full-bleed dark layout; inner components handle their own cards.
    return (
      <main className="flow-fade" style={{ padding: "40px 20px" }}>
        {children}
      </main>
    );
  }

  if (normalized === "jimmy") {
    // Open layout like maximalist; width-only constraint, no outer card.
    return (
      <main className="flow-fade" style={{ padding: "40px 20px" }}>
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    );
  }

  // Modern and minimalist share the base shell geometry for now.
  return <main className="shell flow-fade">{children}</main>;
}

