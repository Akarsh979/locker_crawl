"use client";
import React from "react";

export default function GoldBar({ style }: { style?: React.CSSProperties }) {
  return (
    <svg
      className="gold-bar"
      viewBox="0 0 120 50"
      xmlns="http://www.w3.org/2000/svg"
      style={style}
      aria-hidden
    >
      <defs>
        <linearGradient id="gold" x1="0" x2="1">
          <stop offset="0%" stopColor="#fff2cc" />
          <stop offset="100%" stopColor="#ffb300" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="4"
        rx="6"
        ry="6"
        width="112"
        height="42"
        fill="url(#gold)"
        stroke="rgba(0,0,0,0.12)"
      />
      <g opacity="0.18">
        <rect x="18" y="10" width="70" height="6" fill="#fff" />
      </g>
    </svg>
  );
}
