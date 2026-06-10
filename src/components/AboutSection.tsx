"use client";

import { useEffect, useRef, useCallback, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const CURRENT_ITEMS = [
  { date: "2026.01 —", title: "NomadaToast Lab", sub: "AI Demo Builder" },
  { date: "2026.03 —", title: "Mirror QA", sub: "Fidelity Reviewer" },
] as const;

interface AwardBadge {
  label: string;
  hi?: boolean;
}

interface AwardItem {
  num: string;
  project: string;
  badges: AwardBadge[];
  org: string;
}

const AWARDS: AwardItem[] = [
  {
    num: "#01",
    project: "Rebrand Kit / SITE MIRROR TOUR",
    badges: [
      { label: "Mirror QA - Layout preserved", hi: true },
      { label: "Mobile QA - Responsive preserved", hi: true },
    ],
    org: "+2",
  },
  {
    num: "#02",
    project: "Motion Demo",
    badges: [
      { label: "Motion QA - Scroll behavior preserved", hi: true },
      { label: "Mirror QA - Layout preserved", hi: true },
      { label: "Mobile QA - Responsive preserved", hi: true },
    ],
    org: "+3",
  },
  {
    num: "#03",
    project: "MIRROR LAB",
    badges: [{ label: "Mirror QA - Layout preserved", hi: true }],
    org: "+1",
  },
];

const EMAIL = "hello@nomadatoast.dev";

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function AboutSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  /* Scroll-reveal observer */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const els = root.querySelectorAll<HTMLElement>(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard may be blocked */
    }
  }, []);

  return (
    <section ref={rootRef} className="aboutSection">
      {/* ---------- Hero (sticky) ---------- */}
      <div className="hero">
        <div className="hero__content">
          <div className="hero__left">
            <div className="hero__tag reveal">
              / AI Recreator &mdash; code, Motion demos
            </div>
            <h1 className="hero__name">
              <span className="hero__name-line reveal">
                <span className="hero__name-inner">JO</span>
              </span>
              <span className="hero__name-line reveal">
                <span className="hero__name-inner">
                  <em>TOAST</em>
                </span>
              </span>
            </h1>
          </div>
          <div className="hero__right reveal">
            <div className="hero__years-num">2024</div>
            <div className="hero__years-label">MIRRORS SINCE</div>
          </div>
        </div>
      </div>

      {/* ---------- Introduction ---------- */}
      <div className="contentSection contentSection--second">
        <div className="aboutGrid">
          <div className="aboutGrid__en reveal">
            AI web demos
            <br />
            <strong>fueled by mirrors</strong>
          </div>
          <div className="aboutGrid__en-sub reveal">&amp; motion</div>
          <div className="aboutGrid__jp reveal">
            <p>Jo / NomadaToast builds motion-first AI site demos.</p>
            <p>
              High-fidelity copies, rebrands, scroll-led pages, and motion
              proofs for fast review.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Current ---------- */}
      <div className="contentSection">
        <div className="sectionLabel reveal">
          <span className="sectionLabel__dash" /> Current
        </div>
        <div className="currentGrid">
          {CURRENT_ITEMS.map((item) => (
            <div key={item.title} className="currentItem reveal">
              <div className="currentItem__date">{item.date}</div>
              <div className="currentItem__title">{item.title}</div>
              <div className="currentItem__sub">{item.sub}</div>
              <div className="currentItem__badge">
                <span className="badgePulse" />
                Active
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Awards ---------- */}
      <div className="contentSection">
        <div className="sectionLabel reveal">
          <span className="sectionLabel__dash" /> Awards
        </div>
        <div className="awardList">
          {AWARDS.map((award) => (
            <div key={award.num} className="awardItem reveal">
              <div className="awardItem__num">{award.num}</div>
              <div className="awardItem__body">
                <div className="awardItem__project">{award.project}</div>
                <div className="awardItem__badges">
                  {award.badges.map((b) => (
                    <span
                      key={b.label}
                      className={`awardItem__badge${b.hi ? " hi" : ""}`}
                    >
                      {b.label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="awardItem__org">{award.org}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Contact Footer ---------- */}
      <footer className="about-footer">
        <div className="about-footer__meta">
          <span className="about-footer__meta-label">
            &mdash; Get in touch
          </span>
          <span className="about-footer__avail">
            Now booking demo swaps
          </span>
        </div>

        <div className="about-footer__marquee" aria-hidden="true">
          <div className="about-footer__marquee-track">
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} className="about-footer__marquee-item">
                {EMAIL}&nbsp;&nbsp;&mdash;&nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>

        <div className="about-footer__actions reveal">
          <div className="about-footer__actions-left">
            <button
              type="button"
              className="about-footer__copy"
              onClick={handleCopyEmail}
            >
              {copied ? "Copied!" : "Copy email"}
            </button>
            <a
              href={`mailto:${EMAIL}`}
              className="about-footer__mailto"
            >
              {EMAIL}
            </a>
          </div>
          <div className="about-footer__socials">
            <a
              href="https://x.com/nomadatoast"
              target="_blank"
              rel="noopener noreferrer"
              className="about-footer__social-link"
            >
              X&nbsp;&#8599;
            </a>
            <a
              href="https://instagram.com/nomadatoast"
              target="_blank"
              rel="noopener noreferrer"
              className="about-footer__social-link"
            >
              Instagram&nbsp;&#8599;
            </a>
          </div>
        </div>

        <div className="about-footer__copyright">
          NomadaToast 2026 / Powered by Claude
        </div>
      </footer>

      {/* ---------- Scoped styles ---------- */}
      <style>{`
        /* ---- Fonts ---- */
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

        .aboutSection {
          --font-syne: 'Syne', sans-serif;
          --font-space-mono: 'Space Mono', monospace;
          --col-blue: #30b8ff;
          --col-white: #f0ece4;
          --about-fg: #f0ece4;
          --about-fg-dim: #585551;
          --about-border: #191513;
          --about-bg: #0c0a09;
          --about-accent2: #006aaa;

          position: relative;
          background: var(--about-bg);
          color: var(--about-fg);
        }

        /* ---- Reveal animation ---- */
        .reveal {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.visible {
          opacity: 1;
          transform: none;
        }

        /* ---- Hero ---- */
        .hero {
          position: sticky;
          top: 0;
          width: 100%;
          height: 100dvh;
          overflow: hidden;
          background: transparent;
          z-index: 1;
        }
        .hero__content {
          position: absolute;
          inset: auto 0 0;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding: 0 2.5rem 2rem;
          z-index: 10;
        }
        .hero__tag {
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--col-blue);
          margin-bottom: 1rem;
        }
        .hero__name {
          margin: 0;
          padding: 0;
        }
        .hero__name-line {
          display: block;
          overflow: hidden;
        }
        .hero__name-inner {
          display: inline-block;
          font-family: var(--font-syne);
          font-size: 3rem;
          font-weight: 800;
          letter-spacing: 0.02em;
          line-height: 0.9;
        }
        .hero__name-inner em {
          font-style: italic;
        }
        .hero__right {
          text-align: right;
        }
        .hero__years-num {
          font-family: var(--font-space-mono);
          font-size: 1rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .hero__years-label {
          font-family: var(--font-space-mono);
          font-size: 0.625rem;
          text-transform: uppercase;
          color: var(--about-fg-dim);
        }

        /* ---- Content sections ---- */
        .contentSection {
          padding: 7.5rem 3.75rem;
          position: relative;
          z-index: 10;
        }
        .contentSection--second {
          padding: 10rem 0 15rem;
        }

        /* ---- Section label ---- */
        .sectionLabel {
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--col-blue);
          margin-bottom: 4rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .sectionLabel__dash {
          display: inline-block;
          width: 1.5rem;
          height: 1px;
          background: var(--col-blue);
        }

        /* ---- About grid (introduction) ---- */
        .aboutGrid {
          padding-left: 3.75rem;
        }
        .aboutGrid__en {
          font-family: var(--font-syne);
          font-size: 10vw;
          line-height: 0.6;
          font-weight: 800;
          letter-spacing: -0.05em;
          margin-bottom: 2rem;
        }
        .aboutGrid__en strong {
          color: var(--col-blue);
          font-weight: 800;
        }
        .aboutGrid__en-sub {
          font-family: var(--font-syne);
          font-weight: 800;
          font-size: 5vw;
          line-height: 1;
          letter-spacing: -0.05em;
          margin-bottom: 3rem;
        }
        .aboutGrid__jp {
          font-size: 0.875rem;
          line-height: 2.1;
          padding-left: 1rem;
          max-width: 38rem;
        }
        .aboutGrid__jp p {
          margin: 0 0 0.5rem;
        }

        /* ---- Current grid ---- */
        .currentGrid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
        }
        .currentItem {
          position: relative;
          padding: 2.5rem 2.75rem;
          display: flex;
          flex-direction: column;
          transition: background 0.3s;
          min-height: 12rem;
          border: 1px solid var(--about-border);
        }
        .currentItem:hover {
          background: rgba(255, 255, 255, 0.02);
        }
        .currentItem__date {
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.15em;
          color: var(--col-blue);
          margin-bottom: 1rem;
        }
        .currentItem__title {
          font-family: var(--font-syne);
          font-size: 2.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 0.625rem;
        }
        .currentItem__sub {
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          color: var(--about-fg-dim);
          letter-spacing: 0.05em;
          margin-top: auto;
        }
        .currentItem__badge {
          position: absolute;
          top: 2.25rem;
          right: 2.5rem;
          font-family: var(--font-space-mono);
          font-size: 0.625rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--col-blue);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .badgePulse {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--col-blue);
          animation: aboutPulse 2s ease-in-out infinite;
        }

        @keyframes aboutPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        /* ---- Award items ---- */
        .awardList {
          border-top: 1px solid var(--about-border);
        }
        .awardItem {
          display: grid;
          grid-template-columns: 3.75rem 1fr auto;
          gap: 0 2.5rem;
          padding: 2.25rem 0;
          border-bottom: 1px solid var(--about-border);
          align-items: start;
        }
        .awardItem__num {
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          color: var(--about-fg-dim);
          letter-spacing: 0.1em;
          padding-top: 0.25rem;
        }
        .awardItem__body {
          min-width: 0;
        }
        .awardItem__project {
          font-family: var(--font-syne);
          font-size: 2.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 0.875rem;
        }
        .awardItem__badges {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .awardItem__badge {
          font-family: var(--font-space-mono);
          font-size: 0.625rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.3125rem 0.625rem;
          border: 1px solid var(--about-border);
          color: var(--about-fg-dim);
          white-space: nowrap;
        }
        .awardItem__badge.hi {
          border-color: var(--about-accent2);
          color: var(--col-blue);
        }
        .awardItem__org {
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          color: var(--about-fg-dim);
          letter-spacing: 0.08em;
          text-align: right;
          padding-top: 0.25rem;
        }

        /* ---- Contact footer ---- */
        .about-footer {
          position: relative;
          z-index: 10;
          padding-bottom: 2rem;
        }
        .about-footer__meta {
          padding: 1.5rem 3.5rem;
          display: flex;
          justify-content: space-between;
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
        }
        .about-footer__meta-label {
          color: var(--col-blue);
        }
        .about-footer__avail {
          color: var(--col-blue);
        }

        /* Marquee */
        .about-footer__marquee {
          overflow: hidden;
          white-space: nowrap;
          padding: 2rem 0;
        }
        .about-footer__marquee-track {
          display: inline-flex;
          animation: marqueeScroll 20s linear infinite;
        }
        .about-footer__marquee-item {
          font-family: var(--font-syne);
          font-size: 6vw;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--about-fg);
          flex-shrink: 0;
        }

        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* Actions */
        .about-footer__actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem 3.5rem;
        }
        .about-footer__actions-left {
          display: flex;
        }
        .about-footer__copy {
          width: 10rem;
          height: 3.75rem;
          background: var(--col-blue);
          border: solid 1px var(--col-blue);
          color: #000;
          font-family: var(--font-space-mono);
          font-size: 0.8125rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          font-weight: 700;
          cursor: pointer;
          transition: opacity 0.2s;
        }
        .about-footer__copy:hover {
          opacity: 0.85;
        }
        .about-footer__mailto {
          height: 3.75rem;
          padding: 0 1.5rem;
          border: 1px solid var(--col-white);
          border-left: none;
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--col-white);
          display: inline-flex;
          align-items: center;
          text-decoration: none;
          transition: background 0.2s;
        }
        .about-footer__mailto:hover {
          background: rgba(255, 255, 255, 0.04);
        }
        .about-footer__socials {
          display: flex;
          gap: 2rem;
        }
        .about-footer__social-link {
          font-family: var(--font-space-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--col-white);
          text-decoration: none;
          transition: color 0.2s;
        }
        .about-footer__social-link:hover {
          color: var(--col-blue);
        }
        .about-footer__copyright {
          font-family: var(--font-space-mono);
          font-size: 0.625rem;
          color: var(--about-fg-dim);
          text-align: right;
          padding: 2rem 3.5rem 0;
        }

        /* ---- Mobile ---- */
        @media (max-width: 768px) {
          .contentSection {
            padding: 4.5rem 1.5rem;
          }
          .contentSection--second {
            padding: 6rem 0 10rem;
          }
          .aboutGrid {
            padding: 0 1.5rem;
          }
          .aboutGrid__en {
            font-size: 2rem;
            line-height: 1;
          }
          .aboutGrid__en-sub {
            font-size: 2rem;
          }
          .aboutGrid__jp {
            padding: 0;
          }
          .currentGrid {
            grid-template-columns: 1fr;
          }
          .currentItem {
            padding: 2.5rem 0;
          }
          .currentItem__badge {
            right: 0;
          }
          .awardItem {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
          .awardItem__project {
            font-size: 1.5rem;
          }
          .awardItem__org {
            text-align: left;
          }
          .currentItem__title {
            font-size: 1.5rem;
          }
          .hero__content {
            padding: 0 1.5rem 1.5rem;
          }
          .about-footer__meta {
            padding: 1.5rem;
            flex-direction: column;
            gap: 0.5rem;
          }
          .about-footer__actions {
            padding: 2rem 1.5rem;
            flex-direction: column;
            gap: 1.5rem;
            align-items: flex-start;
          }
          .about-footer__marquee-item {
            font-size: 10vw;
          }
          .about-footer__copyright {
            padding: 2rem 1.5rem 0;
          }
        }
      `}</style>
    </section>
  );
}
