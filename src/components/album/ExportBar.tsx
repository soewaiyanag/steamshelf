"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

const FORMATS = [
  { format: "json", label: "JSON" },
  { format: "md", label: "Markdown" },
  { format: "csv", label: "CSV" },
] as const;

type Status =
  | { kind: "idle" }
  | { kind: "busy"; label: string }
  | { kind: "done"; text: string }
  | { kind: "error"; text: string };

/** Copy or download everything: games, playtime, genres and achievements. */
export function ExportBar({ id }: { id: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const base = `/api/export/${encodeURIComponent(id)}`;

  async function copy(format: string, label: string) {
    setStatus({ kind: "busy", label });
    try {
      const res = await fetch(`${base}?format=${format}`);
      const text = await res.text();
      if (!res.ok) {
        let message = `Export failed (${res.status}).`;
        try {
          message = JSON.parse(text).error ?? message;
        } catch {}
        throw new Error(message);
      }
      await navigator.clipboard.writeText(text);
      setStatus({ kind: "done", text: `${label} copied, ${Math.max(1, Math.round(text.length / 1024))} KB.` });
    } catch (err) {
      setStatus({ kind: "error", text: `${(err as Error).message} Try Download instead.` });
    }
  }

  const busy = status.kind === "busy";
  return (
    <div className="export">
      <div className="export-row">
        <span className="export-label">Copy</span>
        {FORMATS.map((f) => (
          <button key={f.format} type="button" className="btn btn-small" disabled={busy} onClick={() => copy(f.format, f.label)}>
            <Copy aria-hidden="true" /> {f.label}
          </button>
        ))}
      </div>
      <div className="export-row">
        <span className="export-label">Download</span>
        {FORMATS.map((f) => (
          <a key={f.format} className="btn btn-small" href={`${base}?format=${f.format}&download=1`} download>
            <Download aria-hidden="true" /> {f.label}
          </a>
        ))}
      </div>
      <p className={`export-status ${status.kind === "error" ? "is-error" : ""}`} aria-live="polite">
        {status.kind === "idle" && "Games, playtime, genres and every achievement, as a file or on the clipboard."}
        {status.kind === "busy" && `Preparing ${status.label}. The first export checks every played game, so it can take a minute.`}
        {status.kind === "done" && (
          <>
            <Check aria-hidden="true" /> {status.text}
          </>
        )}
        {status.kind === "error" && status.text}
      </p>
    </div>
  );
}
