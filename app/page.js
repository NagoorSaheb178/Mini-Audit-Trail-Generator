"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [content, setContent] = useState("");
  const [versions, setVersions] = useState([]);
  const [saving, setSaving] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadVersions() {
      try {
        const res = await fetch("/api/versions");
        const data = await res.json();
        setVersions(data.versions || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load version history");
      } finally {
        setLoadingHistory(false);
      }
    }
    loadVersions();
  }, []);

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/save-version", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Failed to save version");
      }

      const data = await res.json();
      if (data.version) {
        setVersions((prev) => [data.version, ...prev]);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong while saving");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>Mini Audit Trail Generator</h1>
        <p>
          Type anything in the editor, hit <strong>Save Version</strong>, and we&apos;ll
          generate a lightweight audit trail: added words, removed words, and length
          changes over time.
        </p>
      </header>

      <section className="main-grid">
        <div className="editor-card">
          <h2>Content Editor</h2>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start typing your draft, requirements, notes, etc…"
          />
          <button
            className="primary-btn"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving…" : "Save Version"}
          </button>
          {error && <p className="error-text">{error}</p>}
        </div>

        <div className="history-card">
          <h2>Version History</h2>
          {loadingHistory ? (
            <p className="muted">Loading history…</p>
          ) : versions.length === 0 ? (
            <p className="muted">
              No versions yet. Start typing on the left and click{" "}
              <strong>Save Version</strong>.
            </p>
          ) : (
            <ul className="version-list">
              {versions.map((v) => (
                <li key={v.id} className="version-item">
                  <div className="version-header">
                    <span className="version-id">#{v.id.slice(0, 8)}</span>
                    <span className="version-time">
                      {new Date(v.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="version-body">
                    <p>
                      <strong>Length:</strong> {v.oldLength} → {v.newLength} words
                    </p>
                    <p>
                      <strong>Added:</strong>{" "}
                      {v.addedWords.length > 0 ? (
                        v.addedWords.join(", ")
                      ) : (
                        <span className="muted">None</span>
                      )}
                    </p>
                    <p>
                      <strong>Removed:</strong>{" "}
                      {v.removedWords.length > 0 ? (
                        v.removedWords.join(", ")
                      ) : (
                        <span className="muted">None</span>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <footer className="page-footer">
        <p>
          Built for the <strong>Mini SaaS</strong> originality test – no database,
          just an in-memory audit trail that resets when the server restarts.
        </p>
      </footer>
    </main>
  );
}
