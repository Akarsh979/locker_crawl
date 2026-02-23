"use client";
import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function ConfettiClient({ run }: { run: boolean }) {
  useEffect(() => {
    if (!run) return;
    const duration = 2000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }, [run]);

  return null;
}
