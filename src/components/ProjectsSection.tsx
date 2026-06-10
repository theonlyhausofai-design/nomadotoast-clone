"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

const projects = [
  { title: "Mirror Lab", slug: "mirror-lab", thumb: "/img/nomadatoast/slots/project-mirror-lab-thumb.webp" },
  { title: "Rebrand Kit\nSITE MIRROR TOUR", slug: "rebrand-kit", thumb: "/img/nomadatoast/slots/project-rebrand-kit-thumb.webp" },
  { title: "Scroll Page", slug: "scroll-page", thumb: "/img/nomadatoast/slots/project-scroll-page-thumb.webp" },
  { title: "Motion Demo", slug: "motion-demo", thumb: "/img/nomadatoast/slots/project-motion-demo-thumb.webp" },
  { title: "LANDING\nFLOW DEMO", slug: "landing-flow", thumb: "/img/nomadatoast/slots/project-landing-flow-thumb.webp" },
  { title: "TOAST OPS", slug: "toast-ops", thumb: "/img/nomadatoast/slots/project-toast-ops-thumb.webp" },
];

export function ProjectsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const thumbRef = useRef<HTMLUListElement>(null);
  const scrollY = useRef(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const handleWheel = useCallback((e: WheelEvent) => {
    const menu = menuRef.current;
    const thumbs = thumbRef.current;
    if (!menu || !thumbs) return;

    const maxScroll = menu.scrollHeight - window.innerHeight;
    const next = scrollY.current + e.deltaY;

    // Let native scroll take over at boundaries (fixes scroll trap)
    if (next <= 0 || next >= maxScroll) {
      if (next <= 0) scrollY.current = 0;
      if (next >= maxScroll) scrollY.current = maxScroll;
      menu.style.transform = `translateY(${-scrollY.current}px)`;
      thumbs.style.transform = `translateY(${-scrollY.current * 0.8}px)`;
      return; // Don't preventDefault — let parent scroll
    }

    e.preventDefault();
    scrollY.current = next;
    menu.style.transform = `translateY(${-scrollY.current}px)`;
    thumbs.style.transform = `translateY(${-scrollY.current * 0.8}px)`;
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    wrap.addEventListener("wheel", handleWheel, { passive: false });
    return () => wrap.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  return (
    <section style={{ position: "relative", marginTop: "4rem" }}>
      <style>{`
        .pj-wrap {
          position: relative;
          overflow: hidden;
          height: 100vh;
        }
        .pj-menu {
          position: relative;
          width: 100%;
          will-change: transform;
          z-index: 1;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .pj-menu li a {
          position: relative;
          display: flex;
          align-items: baseline;
          gap: 1rem;
          padding-left: 2.5rem;
          color: var(--col-white);
          opacity: 0.2;
          text-decoration: none;
          transition: opacity 0.3s;
        }
        .pj-menu li a::before {
          content: "";
          width: 0.3rem;
          height: 100%;
          background: var(--col-blue);
          position: absolute;
          left: 0;
          top: 0;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .pj-menu li a:hover,
        .pj-menu li a:focus-visible {
          opacity: 1;
        }
        .pj-menu li a:hover::before,
        .pj-menu li a:focus-visible::before {
          opacity: 1;
        }
        .pj-menu li a:hover .pj-no,
        .pj-menu li a:focus-visible .pj-no {
          color: var(--col-blue);
        }
        .pj-menu li a:focus-visible {
          outline: 1px solid var(--col-blue);
          outline-offset: 4px;
        }
        .pj-no {
          font-size: 0.8125rem;
          letter-spacing: 0.04em;
          font-family: var(--font-space-mono);
          flex-shrink: 0;
          padding-bottom: 0.3em;
          transition: color 0.3s;
        }
        .pj-title {
          font-size: 8.75rem;
          font-weight: 700;
          font-family: var(--font-mango-grotesque);
          white-space: pre;
          text-transform: uppercase;
          line-height: 0.85;
          padding-top: 0.2rem;
        }
        @media screen and (max-width: 980px) {
          .pj-title { font-size: 3.75rem; }
          .pj-menu li a { padding-left: 0; gap: 0.5rem; }
          .pj-no { font-size: 0.625rem; }
        }
        .pj-thumbs {
          position: absolute;
          top: 0;
          right: 0;
          width: 9.375rem;
          will-change: transform;
          pointer-events: none;
          list-style: none;
          margin: 0;
          padding: 0;
          z-index: 2;
        }
        @media screen and (max-width: 980px) {
          .pj-thumbs { width: 5rem; }
        }
        .pj-thumbs li img {
          width: 100%;
          height: auto;
          object-fit: cover;
          display: block;
          transform: scale(1);
          transition: transform 0.3s ease, filter 0.3s ease;
          transform-origin: right;
          filter: grayscale(100%);
        }
        .pj-thumbs li.is-hovered img {
          transform: scale(1.2);
          filter: grayscale(0%);
          z-index: 100;
          position: relative;
        }
      `}</style>

      <h2 className="sr-only">Projects — NomadaToast</h2>

      <div className="pj-wrap" ref={wrapRef}>
        <ul className="pj-menu" ref={menuRef} role="list">
          {projects.map((project, i) => (
            <li
              key={project.slug}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <a
                href={`/projects/${project.slug}`}
                onFocus={() => setHoveredIndex(i)}
                onBlur={() => setHoveredIndex(null)}
              >
                <span className="pj-no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pj-title">{project.title}</div>
              </a>
            </li>
          ))}
        </ul>

        <ul className="pj-thumbs" ref={thumbRef} aria-hidden="true">
          {projects.map((project, i) => (
            <li
              key={project.slug}
              className={hoveredIndex === i ? "is-hovered" : ""}
            >
              <Image
                src={project.thumb}
                alt=""
                width={150}
                height={200}
                unoptimized
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
