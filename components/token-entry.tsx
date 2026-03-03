import { useState } from "react";
import { useNavigate } from "react-router-dom";

export interface TokenEntryProps {
  /** If set, submit navigates to `{basePath}/session/{token}` (e.g. /modern/session/xxx). */
  basePath?: string;
}

export function TokenEntry({ basePath }: TokenEntryProps = {}) {
  const navigate = useNavigate();
  const [token, setToken] = useState("");
  const sessionPath = basePath ? `${basePath}/session/${token.trim()}` : `/session/${token.trim()}`;

  return (
    <form
      className="grid"
      onSubmit={(event) => {
        event.preventDefault();
        if (!token.trim()) {
          return;
        }
        navigate(sessionPath);
      }}
    >
      <label>
        <div className="label">Magic Link Token</div>
        <input
          value={token}
          onChange={(event) => setToken(event.target.value)}
          placeholder="Paste token from client link"
        />
      </label>
      <div style={{ display: "flex", gap: 10 }}>
        <button type="submit">Start Brief Flow</button>
        <button className="ghost" type="button" onClick={() => navigate("/admin")}>
          Admin
        </button>
      </div>
    </form>
  );
}
