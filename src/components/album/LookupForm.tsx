"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";

export function LookupForm({ compact }: { compact?: boolean }) {
  const router = useRouter();
  const id = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  return (
    <form
      className={`lookup ${compact ? "is-compact" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        const v = value.trim();
        if (!v) {
          setError("Enter a SteamID64, custom URL name or profile link.");
          return;
        }
        setError("");
        router.push(`/u/${encodeURIComponent(v)}`);
      }}
    >
      <label htmlFor={id} className={compact ? "visually-hidden" : "lookup-label"}>
        Open another shelf
      </label>
      <span className="lookup-row">
        <input
          id={id}
          className="field"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Steam profile link or ID"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          autoComplete="off"
          spellCheck={false}
        />
        <button className="btn" type="submit">
          Open
        </button>
      </span>
      {error && (
        <span id={`${id}-error`} className="lookup-error">
          {error}
        </span>
      )}
    </form>
  );
}
