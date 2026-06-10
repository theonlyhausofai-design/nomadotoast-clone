"use client";

import { useCallback, useEffect, useState } from "react";

type HUDState = "idle" | "prompt" | "waiting" | "result";

export function ReactionHUD() {
  const [state, setState] = useState<HUDState>("idle");
  const [reactionTime, setReactionTime] = useState(0);
  const [startTime, setStartTime] = useState(0);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Shift") {
        if (state === "idle") {
          setState("prompt");
        } else if (state === "prompt") {
          setState("waiting");
          const delay = 1000 + Math.random() * 3000;
          setTimeout(() => {
            setStartTime(performance.now());
            setState("prompt");
          }, delay);
        } else if (state === "waiting") {
          // Too early
          setState("idle");
        }
      }
    },
    [state]
  );

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Shift" && state === "prompt" && startTime > 0) {
        const elapsed = (performance.now() - startTime) / 1000;
        setReactionTime(elapsed);
        setState("result");
        setStartTime(0);
        setTimeout(() => setState("idle"), 3000);
      }
    },
    [state, startTime]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);

  const chars = "PRESS SHIFT".split("");

  return (
    <div
      id="reaction-hud"
      aria-hidden="true"
      className={`${state === "prompt" ? "is-prompt" : ""} ${state === "waiting" ? "is-prompt is-waiting" : ""} ${state === "result" ? "is-result" : ""}`}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 400,
        pointerEvents: "none",
        color: "var(--col-white)",
        fontFamily: "var(--font-space-mono)",
      }}
    >
      <div
        id="reaction-prompt"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "calc(50% + 8rem)",
          textAlign: "center",
          opacity: state === "prompt" ? 1 : state === "waiting" ? 0.48 : 0,
          transition:
            "opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          transform:
            state === "prompt"
              ? "translateY(0)"
              : state === "waiting"
                ? "translateY(-8px) scale(0.94)"
                : "translateY(12px)",
          fontSize: "0.82rem",
          fontWeight: 700,
          letterSpacing: "0.14em",
          textTransform: "uppercase" as const,
          fontFamily: "var(--font-space-mono)",
        }}
      >
        {chars.map((char, i) =>
          char === " " ? (
            <span key={i} style={{ margin: "0 0.25rem" }} />
          ) : (
            <span
              key={i}
              className="reaction-prompt__char"
              style={{ display: "inline-block" }}
            >
              {char}
            </span>
          )
        )}
      </div>

      <div
        id="reaction-result"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: "27%",
          textAlign: "center",
          opacity: state === "result" ? 1 : 0,
          transition:
            "opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          transform:
            state === "result" ? "translateY(0)" : "translateY(12px)",
          fontFamily: "var(--font-space-mono)",
        }}
      >
        <div
          style={{
            fontSize: "2rem",
            fontFamily: "var(--font-space-mono)",
            fontWeight: 800,
            letterSpacing: "0.04em",
            lineHeight: 1,
          }}
        >
          {reactionTime.toFixed(3)}s
        </div>
        <div
          style={{
            fontFamily: "var(--font-space-mono)",
            marginTop: "0.5rem",
            fontSize: "0.8rem",
            letterSpacing: "0.22em",
            opacity: 0.65,
          }}
        >
          REACTION TIME
        </div>
      </div>
    </div>
  );
}
