import ReactMarkdown from "react-markdown";

export function BriefCard({ brief }: { brief: string }) {
  return (
    <article className="card">
      <h2 style={{ marginBottom: 8 }}>Generated Brief</h2>
      <div className="markdown">
        <ReactMarkdown>{brief}</ReactMarkdown>
      </div>
    </article>
  );
}
