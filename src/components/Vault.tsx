"use client";
import { useState } from "react";
import ConfettiClient from "./ConfettiClient";

export default function Vault() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [runConfetti, setRunConfetti] = useState(false);

  async function submit() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/passwords/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Request failed");
      if (json.match) {
        setUnlocked(true);
        setRunConfetti(true);
      } else {
        setError("Wrong password. Try again.");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : String(err ?? "Network error");
      setError(message || "Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="vault-panel">
      <div className="vault-row">
        <div className="vault-graphic center">
          <div className={`vault-door ${unlocked ? "open" : ""}`} aria-hidden>
            <div className={`vault-core ${unlocked ? "open" : ""}`} />
          </div>
        </div>

        <div className="controls">
          <h2 style={{ margin: 0 }}>Treasure Locker</h2>
          <p className="muted">
            Enter the secret password to unlock the treasure.
          </p>

          <div style={{ marginTop: 18 }}>
            <input
              aria-label="password"
              className={`input ${error ? "shake" : ""}`}
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submit();
              }}
            />
            <div style={{ marginTop: 12 }}>
              <button
                className="btn"
                onClick={submit}
                disabled={loading}
                aria-disabled={loading}
                aria-busy={loading}
              >
                {loading ? "Checking..." : "Unlock"}
              </button>
            </div>
            {error && (
              <div className="error" role="alert">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>

      {unlocked && (
        <div className="fade-in" style={{ marginTop: 20 }}>
          <ConfettiClient run={runConfetti} />
          <div
            style={{
              padding: 20,
              borderRadius: 12,
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
            }}
          >
            <h3>🎉 Congratulations! You have unlocked the treasure!</h3>
            <p className="muted">Gold and glory await.</p>
            <div style={{ marginTop: 12 }}>
              <div
                style={{
                  width: 120,
                  height: 80,
                  background: "linear-gradient(90deg,#ffd36b,#ff8a00)",
                  borderRadius: 12,
                  boxShadow: "0 10px 40px rgba(255,140,0,0.2)",
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
