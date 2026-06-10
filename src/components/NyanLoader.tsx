"use client";

import { useState, useEffect } from "react";

export function NyanLoader() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      const removeTimer = setTimeout(() => setMounted(false), 300);
      return () => clearTimeout(removeTimer);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div
      id="nyan-loader"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 400,
        pointerEvents: "none",
        color: "var(--col-white)",
        fontFamily: "var(--font-syne)",
        fontWeight: 300,
        fontSize: "1rem",
        letterSpacing: "0.05em",
        animation: "chikachika 4s linear infinite",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.3s ease",
      }}
    >
      000
    </div>
  );
}
