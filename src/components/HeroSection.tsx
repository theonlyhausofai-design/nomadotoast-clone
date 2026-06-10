"use client";

import { useEffect, useState } from "react";

export function HeroSection() {
  const [visible, setVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const scrollContainer = document.querySelector(".l-main");
    if (!scrollContainer) return;
    const handleScroll = () => {
      setIsScrolled(scrollContainer.scrollTop > 10);
    };
    scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section style={{ position: "relative", width: "100%", height: "100dvh" }}>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          padding: "0 2.5rem 2rem",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        {/* Left — tag + name */}
        <div>
          <div
            className={`hero-reveal${visible ? " is-visible" : ""}`}
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "0.6875rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase" as const,
              color: "var(--col-blue)",
              marginBottom: "1rem",
            }}
          >
            / AI Recreator — code, Motion demos
          </div>
          <h1 style={{ textWrap: "balance" as React.CSSProperties["textWrap"] }}>
            <span
              className={`hero-reveal hero-reveal-delay-1${visible ? " is-visible" : ""}`}
              style={{
                display: "block",
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(3rem, 8vw, 6rem)",
                fontWeight: 800,
                letterSpacing: "0.02em",
                lineHeight: 0.9,
                color: "var(--col-white)",
              }}
            >
              JO
            </span>
            <span
              className={`hero-reveal hero-reveal-delay-2${visible ? " is-visible" : ""}`}
              style={{
                display: "block",
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(3rem, 8vw, 6rem)",
                fontWeight: 800,
                letterSpacing: "0.02em",
                lineHeight: 0.9,
                color: "var(--col-white)",
                fontStyle: "italic",
              }}
            >
              TOAST
            </span>
          </h1>
        </div>

        {/* Right — year */}
        <div
          className={`hero-reveal hero-reveal-delay-3${visible ? " is-visible" : ""}`}
          style={{ textAlign: "right" }}
        >
          <div
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "1rem",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1,
              color: "var(--col-white)",
              marginBottom: "0.25rem",
            }}
          >
            2024
          </div>
          <div
            style={{
              fontFamily: "var(--font-space-mono)",
              fontSize: "0.625rem",
              textTransform: "uppercase" as const,
              color: "var(--about-fg-dim)",
              letterSpacing: "0.1em",
            }}
          >
            MIRRORS SINCE
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "1.75rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pointerEvents: "none",
          opacity: isScrolled ? 0 : 1,
          transition: "opacity 0.4s ease",
          zIndex: 10,
        }}
      >
        <span
          style={{
            display: "block",
            fontFamily: "var(--font-space-mono)",
            fontSize: "0.625rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase" as const,
            color: "var(--col-white)",
            textAlign: "center",
            marginBottom: "0.5rem",
            opacity: 0.5,
          }}
        >
          SCROLL
        </span>
        <div
          style={{
            position: "relative",
            width: 1,
            height: "2.75rem",
            background: "var(--about-border)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-100%",
              left: 0,
              width: "100%",
              height: "100%",
              background: "var(--col-blue)",
              animation: "scrollerBarSlide 1.6s 0.4s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
