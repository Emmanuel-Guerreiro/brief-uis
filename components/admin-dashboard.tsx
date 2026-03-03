"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  createAccessLink,
  createProject,
  getSessionDetails,
  listProjectSessions,
  listProjects
} from "../lib/api";

type Project = { id: string; name: string; brand_name: string; description?: string };

type SessionSummary = {
  id: string;
  status: string;
  current_round: number;
  satisfaction_score?: number;
  started_at: string;
};

export function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>("");
  const [projectName, setProjectName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [tagsInput, setTagsInput] = useState("uplifting,electronic,cinematic");
  const [sessions, setSessions] = useState<SessionSummary[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState("");
  const [sessionDetails, setSessionDetails] = useState<{ rounds: Array<{ round_no: number; choice: string; reasons: string[] }>; brief: string | null } | null>(null);
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function reloadProjects(): Promise<void> {
    const response = await listProjects();
    setProjects(response.projects);
    if (!selectedProjectId && response.projects[0]) {
      setSelectedProjectId(response.projects[0].id);
    }
  }

  async function reloadSessions(projectId: string): Promise<void> {
    const response = await listProjectSessions(projectId);
    setSessions(response.sessions);
  }

  useEffect(() => {
    void reloadProjects().catch((reason) => setError(reason instanceof Error ? reason.message : "Failed loading projects."));
  }, []);

  useEffect(() => {
    if (!selectedProjectId) {
      return;
    }
    void reloadSessions(selectedProjectId).catch((reason) => setError(reason instanceof Error ? reason.message : "Failed loading sessions."));
  }, [selectedProjectId]);

  async function handleCreateProject(): Promise<void> {
    try {
      setError(null);
      const allowedTags = tagsInput
        .split(",")
        .map((entry) => entry.trim())
        .filter(Boolean);

      await createProject({
        name: projectName,
        brandName,
        allowedTags
      });

      setProjectName("");
      setBrandName("");
      await reloadProjects();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Project creation failed.");
    }
  }

  async function handleCreateLink(): Promise<void> {
    if (!selectedProjectId) {
      return;
    }
    try {
      setError(null);
      const response = await createAccessLink(selectedProjectId);
      setGeneratedLink(response.url);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Link creation failed.");
    }
  }

  async function openSessionDetails(sessionId: string): Promise<void> {
    try {
      setSelectedSessionId(sessionId);
      const details = await getSessionDetails(sessionId);
      setSessionDetails(details);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to load session details.");
    }
  }

  return (
    <main className="shell flow-fade">
      <div style={{ marginBottom: 16 }}>
        <div className="label">Admin Dashboard</div>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>Projects and Sessions</h1>
      </div>

      {error ? <p className="error">{error}</p> : null}

      <section className="grid two" style={{ marginBottom: 20 }}>
        <article className="card">
          <h2 style={{ marginBottom: 10 }}>Create Project</h2>
          <div className="grid">
            <label>
              <div className="label">Project name</div>
              <input value={projectName} onChange={(event) => setProjectName(event.target.value)} placeholder="Q2 Brand Film" />
            </label>
            <label>
              <div className="label">Brand name</div>
              <input value={brandName} onChange={(event) => setBrandName(event.target.value)} placeholder="Aurora Beverages" />
            </label>
            <label>
              <div className="label">Allowed tags (comma separated)</div>
              <input value={tagsInput} onChange={(event) => setTagsInput(event.target.value)} />
            </label>
          </div>
          <div style={{ marginTop: 12 }}>
            <button type="button" onClick={() => void handleCreateProject()} disabled={!projectName || !brandName}>
              Create Project
            </button>
          </div>
        </article>

        <article className="card">
          <h2 style={{ marginBottom: 10 }}>Project Links</h2>
          <label>
            <div className="label">Project</div>
            <select value={selectedProjectId} onChange={(event) => setSelectedProjectId(event.target.value)}>
              <option value="">Select project</option>
              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </label>

          <div style={{ marginTop: 12 }}>
            <button type="button" className="alt" onClick={() => void handleCreateLink()} disabled={!selectedProjectId}>
              Generate Link
            </button>
          </div>

          {generatedLink ? (
            <div style={{ marginTop: 12 }}>
              <div className="label">Client URL</div>
              <input value={generatedLink} readOnly />
            </div>
          ) : null}
        </article>
      </section>

      <section className="grid two">
        <article className="card">
          <h2 style={{ marginBottom: 10 }}>Sessions</h2>
          {sessions.length === 0 ? <p>No sessions yet.</p> : null}
          <div className="grid">
            {sessions.map((entry) => (
              <button key={entry.id} className="ghost" type="button" onClick={() => void openSessionDetails(entry.id)}>
                {entry.id.slice(0, 8)} · {entry.status} · round {entry.current_round}
              </button>
            ))}
          </div>
        </article>

        <article className="card">
          <h2 style={{ marginBottom: 10 }}>Session Detail</h2>
          {!selectedSessionId ? <p>Select a session to inspect inference logs and brief output.</p> : null}
          {sessionDetails ? (
            <div className="grid">
              <div>
                <div className="label">Round Outcomes</div>
                {sessionDetails.rounds.map((round) => (
                  <p key={round.round_no} style={{ margin: "8px 0" }}>
                    R{round.round_no}: {round.choice} ({(round.reasons || []).join(", ") || "no reasons"})
                  </p>
                ))}
              </div>
              {sessionDetails.brief ? (
                <div>
                  <div className="label">Brief</div>
                  <div className="markdown">
                  <ReactMarkdown>{sessionDetails.brief}</ReactMarkdown>
                </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </article>
      </section>
    </main>
  );
}
