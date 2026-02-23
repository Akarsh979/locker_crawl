"use client";
import { useEffect, useRef, useState } from "react";
import ConfettiClient from "./ConfettiClient";
import ParticleField from "./ParticleField";
import VaultSVG from "./VaultSVG";
import VaultScene from "./VaultScene";
import useSound from "../hooks/useSound";
import GoldBar from "./GoldBar";

export default function Vault() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [runConfetti, setRunConfetti] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "alarm" | "open">(
    "idle",
  );
  const inputRef = useRef<HTMLInputElement | null>(null);
  const sounds = useSound();

  useEffect(() => {
    if (!unlocked) inputRef.current?.focus();
  }, [unlocked]);

  async function submit() {
    setError(null);
    setLoading(true);
    setState("loading");
    try {
      const res = await fetch("/api/passwords/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Request failed");
      if (json.match) {
        setState("open");
        setUnlocked(true);
        setRunConfetti(true);
        try {
          sounds.playLock();
        } catch {}
      } else {
        setError("ACCESS DENIED — Incorrect Code");
        setState("alarm");
        try {
          sounds.playAlarm();
        } catch {}
        setTimeout(() => {
          setState("idle");
        }, 1400);
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : String(err ?? "Network error");
      setError(message || "Network error");
      setState("alarm");
      setTimeout(() => {
        setState("idle");
      }, 1400);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="vault-panel vignette">
      <ParticleField />
      <div className="vault-row">
        <div className="vault-graphic center" style={{ position: "relative" }}>
          <VaultScene open={unlocked} state={state} />
          <VaultSVG open={unlocked} state={state} />
          {/* gold bars poised around vault when unlocked */}
          {unlocked && (
            <div className="gold-spill" aria-hidden>
              <GoldBar
                style={{ transform: "translateY(-60px) rotate(-8deg)" }}
              />
              <GoldBar
                style={{
                  transform: "translateX(40px) translateY(-40px) rotate(6deg)",
                }}
              />
              <GoldBar
                style={{
                  transform:
                    "translateX(-46px) translateY(-20px) rotate(-4deg)",
                }}
              />
            </div>
          )}
        </div>

        <div className="controls">
          <h2
            style={{
              margin: 0,
              color: "var(--accent-2)",
              textShadow: "0 6px 26px rgba(255,34,51,0.06)",
              fontFamily: "Orbitron, Inter, sans-serif",
            }}
          >
            TREASURE LOCKER
          </h2>
          <p className="muted">Enter the secret code to unlock the vault.</p>

          <div style={{ marginTop: 18 }}>
            <input
              ref={inputRef}
              aria-label="password"
              className={`input ${state === "alarm" ? "shake" : ""}`}
              type="password"
              placeholder="Enter code"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submit();
              }}
              aria-invalid={!!error}
            />
            <div style={{ marginTop: 12 }}>
              <button
                className="btn"
                onClick={submit}
                disabled={loading}
                aria-disabled={loading}
                aria-busy={loading}
              >
                {loading ? "Verifying…" : "Unlock Treasure"}
              </button>
            </div>
            {error && (
              <div
                className="error"
                role="alert"
                style={{ color: "var(--accent)" }}
              >
                {error}
              </div>
            )}
          </div>
        </div>
      </div>

      {unlocked && (
        <div className="victory-overlay">
          <ConfettiClient run={runConfetti} />
          <div className="victory-card fade-in">
            <h3
              style={{
                margin: 0,
                color: "var(--accent-2)",
                textShadow: "0 12px 40px rgba(255,130,120,0.08)",
                fontFamily: "Orbitron, Inter, sans-serif",
              }}
            >
              🎉 CONGRATULATIONS — TREASURE UNLOCKED!
            </h3>
            <p className="muted" style={{ marginTop: 8 }}>
              Take your reward. The vault yields its secret.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
