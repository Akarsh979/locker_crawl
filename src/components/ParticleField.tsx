"use client";
import React, { useEffect, useState } from "react";

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

type P = { left: string; width: string; height: string; animationDuration: string; animationDelay: string; opacity: number };

export default function ParticleField({ count = 28 }: { count?: number }) {
  const [particles, setParticles] = useState<P[]>([]);

  useEffect(() => {
    const arr: P[] = Array.from({ length: count }).map(() => {
      const left = Math.round(rand(5, 95));
      const size = Math.round(rand(4, 10));
      const delay = rand(0, 8).toFixed(2);
      const duration = rand(6, 18).toFixed(2);
      const opacity = parseFloat((Math.random() * (0.8 - 0.2) + 0.2).toFixed(6));
      return { left: `${left}%`, width: `${size}px`, height: `${size}px`, animationDuration: `${duration}s`, animationDelay: `${delay}s`, opacity };
    });
    setParticles(arr);
  }, [count]);

  return (
    <div aria-hidden className="particle-field">
      {particles.map((p, i) => (
        <span key={i} className="particle" style={p} />
      ))}
      <div className="grain" />
    </div>
  );
}
