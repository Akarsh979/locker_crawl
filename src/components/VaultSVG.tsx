"use client";
import React from "react";

export default function VaultSVG({
  open = false,
  state = "idle",
}: {
  open?: boolean;
  state?: "idle" | "loading" | "alarm" | "open";
}) {
  const doorClass = `vault-door ${open ? "open" : ""} ${state === "loading" ? "pulse" : ""} ${state === "alarm" ? "alarm" : ""}`;
  const coreClass = `vault-core ${open ? "open" : ""} ${state === "loading" ? "locking" : ""}`;
  return (
    <div
      className={doorClass}
      role="img"
      aria-label={open ? "Vault open" : "Vault closed"}
    >
      <svg
        width="180"
        height="180"
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute" }}
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#2b0606" />
            <stop offset="100%" stopColor="#150404" />
          </linearGradient>
        </defs>
        <rect
          x="6"
          y="6"
          width="168"
          height="168"
          rx="18"
          fill="url(#g1)"
          stroke="rgba(255,34,51,0.08)"
          strokeWidth="2"
        />
        <g transform="translate(90,90)">
          <circle r="36" fill="rgba(0,0,0,0.3)" />
          <circle
            r="22"
            fill={open ? "rgba(255,195,100,0.9)" : "rgba(255,34,51,0.12)"}
            style={{
              filter: open
                ? "drop-shadow(0 6px 20px rgba(255,195,100,0.15))"
                : undefined,
            }}
          />
        </g>
      </svg>
      <div className={coreClass} />
    </div>
  );
}
