"use client";

import { useState } from "react";
import { XIcon, InstagramIcon } from "@/components/icons";

export function Footer() {
  const [isActive, setIsActive] = useState(false);

  const handleToggle = () => {
    setIsActive((prev) => {
      const next = !prev;
      document.documentElement.setAttribute(
        "data-theme",
        next ? "light" : "dark"
      );
      return next;
    });
  };

  return (
    <footer
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        zIndex: 100,
        pointerEvents: "none",
      }}
    >
      <style>{`
        .footer-toggle:focus-visible {
          outline: 1px solid var(--col-blue);
          outline-offset: 4px;
        }
        .footer-social:focus-visible {
          outline: 1px solid var(--col-blue);
          outline-offset: 4px;
        }
        @media screen and (max-width: 980px) {
          .footer-switcher { left: 1.25rem !important; }
          .footer-sns { right: 1.25rem !important; }
        }
      `}</style>

      {/* Switcher */}
      <div
        className="footer-switcher"
        style={{
          position: "absolute",
          bottom: 30,
          left: 40,
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          lineHeight: 1,
          fontSize: "max(12px, 0.75rem)",
          color: "var(--col-white)",
          pointerEvents: "auto",
        }}
      >
        <button
          type="button"
          className="footer-toggle"
          onClick={handleToggle}
          aria-label={`Switch to ${isActive ? "dark" : "light"} mode`}
          aria-pressed={isActive}
          style={{
            position: "relative",
            width: 28,
            height: 14,
            borderRadius: 999,
            border: "1px solid var(--col-white)",
            boxSizing: "border-box",
            background: "transparent",
            padding: 0,
            cursor: "pointer",
            flexShrink: 0,
            // Expand touch target
            minWidth: 44,
            minHeight: 44,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: "50%",
              left: 3,
              marginTop: -3,
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: "var(--col-white)",
              transition: "transform 0.2s ease",
              transform: isActive ? "translateX(14px)" : "translateX(0)",
            }}
          />
        </button>
        <span
          onClick={handleToggle}
          role="presentation"
          style={{
            fontFamily: "var(--font-syne)",
            letterSpacing: "0.08em",
            textTransform: "uppercase" as const,
            cursor: "pointer",
            userSelect: "none" as const,
          }}
        >
          LIGHTS
        </span>
      </div>

      {/* Social links */}
      <nav
        className="footer-sns"
        aria-label="Social links"
        style={{
          position: "absolute",
          bottom: 24,
          right: "2.5rem",
          display: "flex",
          alignItems: "center",
          gap: "0.625rem",
          pointerEvents: "auto",
        }}
      >
        <a
          href="https://x.com/nomadatoast"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow on X (Twitter)"
          className="footer-social"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 44,
            minHeight: 44,
            color: "var(--col-white)",
          }}
        >
          <XIcon />
        </a>
        <a
          href="https://www.instagram.com/nomadatoast/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow on Instagram"
          className="footer-social"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 44,
            minHeight: 44,
            color: "var(--col-white)",
          }}
        >
          <InstagramIcon />
        </a>
      </nav>
    </footer>
  );
}
