"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "@/components/ui/theme-provider";

type NodePoint = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  warm: boolean;
};

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const contourY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -140]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Calm, lightweight floating neural-data mesh (easy on the eyes, gently alive)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initNodes = (w: number, h: number) => {
      const count = Math.min(46, Math.max(22, Math.floor((w * h) / 36000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        r: idx % 6 === 0 ? 2 : 1.3,
        warm: idx % 5 === 0
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes(width, height);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    const linkDist = 155;
    const linkDistSq = linkDist * linkDist;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = themeRef.current === "light";

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;

        // Subtle calm node drift away from cursor
        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 19000 && d2 > 1) {
            const d = Math.sqrt(d2);
            n.x += (dx / d) * 0.35;
            n.y += (dy / d) * 0.35;
          }
        }
      }

      // Draw ultra-subtle data links
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const alpha = (1 - Math.sqrt(d2) / linkDist) * (isLight ? 0.12 : 0.14);
            ctx.strokeStyle =
              a.warm || b.warm
                ? `rgba(249, 115, 22, ${alpha * 0.72})`
                : `rgba(94, 234, 212, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw crisp calm nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = n.warm
          ? isLight
            ? "rgba(234, 88, 12, 0.35)"
            : "rgba(251, 146, 60, 0.42)"
          : isLight
            ? "rgba(13, 148, 136, 0.3)"
            : "rgba(94, 234, 212, 0.38)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Ultra-clean, airy top light falloff — zero muddy fog */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_68%_38%_at_50%_0%,rgba(20,184,166,0.065),transparent_68%)]" />
      <div className="studio-grid absolute inset-0" />

      {/* Delicate scroll-parallaxed topographic contour lines */}
      <motion.svg
        style={{ y: contourY }}
        viewBox="0 0 1440 1100"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute -inset-y-24 inset-x-0 h-[calc(100%+12rem)] w-full opacity-[0.075]"
      >
        <path
          d="M-120 180 C 220 40, 480 310, 820 170 C 1080 60, 1300 240, 1580 120"
          stroke="rgb(var(--accent-teal-soft-rgb))"
          strokeWidth="1.1"
        />
        <path
          d="M-90 520 C 260 390, 520 670, 880 510 C 1140 395, 1340 560, 1560 460"
          stroke="rgb(var(--hairline-rgb))"
          strokeWidth="1"
        />
        <path
          d="M-110 860 C 240 720, 580 980, 960 820 C 1220 710, 1380 860, 1580 760"
          stroke="rgb(var(--accent-warm-soft-rgb))"
          strokeWidth="1"
        />
      </motion.svg>

      {/* Calm live neural-data constellation */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
