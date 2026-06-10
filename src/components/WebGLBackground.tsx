"use client";

import { useEffect, useRef } from "react";

export function WebGLBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // Initialize particles
    const initParticles = () => {
      particles.length = 0;
      const count = Math.floor((canvas.width * canvas.height) / 4000);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 2 + 1,
          alpha: Math.random() * 0.4 + 0.1,
        });
      }
    };

    const draw = () => {
      time += 0.005;
      const { width, height } = canvas;

      // Dark background
      ctx.fillStyle = "#080808";
      ctx.fillRect(0, 0, width, height);

      // Central glow — red/orange like the original
      const cx = width * 0.5;
      const cy = height * 0.4;
      const r = Math.min(width, height) * 0.45;

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      glow.addColorStop(0, "rgba(180, 40, 20, 0.08)");
      glow.addColorStop(0.3, "rgba(200, 60, 20, 0.04)");
      glow.addColorStop(0.6, "rgba(120, 20, 10, 0.02)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Wireframe circle hint
      ctx.strokeStyle = "rgba(200, 60, 30, 0.12)";
      ctx.lineWidth = 0.5;
      const wireR = Math.min(width, height) * 0.25;
      const segments = 24;
      for (let i = 0; i < segments; i++) {
        const a1 = (i / segments) * Math.PI * 2 + time * 0.2;
        const a2 = ((i + 1) / segments) * Math.PI * 2 + time * 0.2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a1) * wireR, cy + Math.sin(a1) * wireR);
        ctx.lineTo(cx + Math.cos(a2) * wireR, cy + Math.sin(a2) * wireR);
        // Cross lines
        const a3 = ((i + segments / 2) / segments) * Math.PI * 2 + time * 0.2;
        ctx.moveTo(cx + Math.cos(a1) * wireR, cy + Math.sin(a1) * wireR);
        ctx.lineTo(cx + Math.cos(a3) * wireR * 0.6, cy + Math.sin(a3) * wireR * 0.6);
        ctx.stroke();
      }

      // Second ring
      const wireR2 = wireR * 1.3;
      ctx.strokeStyle = "rgba(200, 60, 30, 0.06)";
      for (let i = 0; i < segments; i++) {
        const a1 = (i / segments) * Math.PI * 2 - time * 0.15;
        const a2 = ((i + 1) / segments) * Math.PI * 2 - time * 0.15;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a1) * wireR2, cy + Math.sin(a1) * wireR2);
        ctx.lineTo(cx + Math.cos(a2) * wireR2, cy + Math.sin(a2) * wireR2);
        ctx.stroke();
      }

      // Floating particles — red/orange pixel dots
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const flicker = 0.5 + 0.5 * Math.sin(time * 2 + p.x * 0.01);
        ctx.fillStyle = `rgba(200, 70, 30, ${p.alpha * flicker})`;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
      }

      // Subtle blue accent glow bottom
      const blueGlow = ctx.createRadialGradient(
        cx, height * 0.9, 0,
        cx, height * 0.9, width * 0.3
      );
      blueGlow.addColorStop(0, "rgba(48, 184, 255, 0.03)");
      blueGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = blueGlow;
      ctx.fillRect(0, 0, width, height);

      animationId = requestAnimationFrame(draw);
    };

    resize();
    initParticles();
    window.addEventListener("resize", () => { resize(); initParticles(); });
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div
      id="webgl"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}
