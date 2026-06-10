"use client";

import { useEffect, useState } from "react";

export function IntroCounter() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = 2400;
    const interval = 30;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCount(Math.floor(progress * 100));

      if (step >= steps) {
        clearInterval(timer);
        setCount(100);
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => setVisible(false), 300);
        }, 400);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      id="intro-counter"
      aria-hidden="true"
      style={{
        position: "fixed",
        right: "2.5rem",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 400,
        pointerEvents: "none",
        display: "flex",
        clipPath: exiting ? "inset(0 0 110% 0)" : "inset(0 0 0 0)",
        transition: "clip-path 0.3s cubic-bezier(0.7, 0, 0.84, 0)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-space-mono)",
          fontSize: "0.6rem",
          letterSpacing: "0.15em",
          color: "var(--col-white)",
          lineHeight: 1,
          opacity: 0.7,
        }}
      >
        {String(count).padStart(3, "0")}
      </div>
    </div>
  );
}
