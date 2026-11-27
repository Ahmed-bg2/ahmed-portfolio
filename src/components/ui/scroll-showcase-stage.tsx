"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, Pause, Play, RotateCcw } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useTheme } from "@/components/ui/theme-provider";
import { profile } from "@/lib/portfolio";

type Particle = {
  homeX: number;
  homeY: number;
  scatterX: number;
  scatterY: number;
  exitX: number;
  exitY: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  sizeW: number;
  sizeH: number;
  warm: boolean;
  phase: number;
  alphaBoost: number;
};

function sampleMonogramParticles(): Particle[] {
  const off = document.createElement("canvas");
  const w = 420;
  const h = 220;
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 180px 'Space Grotesk', Inter, system-ui, sans-serif";
  ctx.fillText("AB", w / 2, h / 2 + 8);

  const img = ctx.getImageData(0, 0, w, h).data;
  const particles: Particle[] = [];
  // Tighter vertical scanline columns (Kadida MK matrix look)
  const stepX = 4;
  const stepY = 4;

  for (let y = 0; y < h; y += stepY) {
    for (let x = 0; x < w; x += stepX) {
      const alpha = img[(y * w + x) * 4 + 3];
      if (alpha > 115) {
        const nx = (x - w / 2) / (w / 2);
        const ny = (y - h / 2) / (h / 2);
        const angle = Math.atan2(ny, nx) + (Math.random() - 0.5) * 0.9;
        const entrySpread = 0.25 + Math.random() * 0.55;
        const exitSpread = 1.15 + Math.random() * 1.65;
        particles.push({
          homeX: nx,
          homeY: ny,
          // Tighter initial scatter so AB is immediately recognizable as you scroll in
          scatterX: nx + Math.cos(angle) * entrySpread,
          scatterY: ny + Math.sin(angle) * entrySpread,
          exitX: nx + Math.cos(angle) * exitSpread,
          exitY: ny + Math.sin(angle) * exitSpread - 0.35,
          ox: 0,
          oy: 0,
          vx: 0,
          vy: 0,
          sizeW: Math.random() > 0.7 ? 2.1 : 1.65,
          sizeH: Math.random() > 0.6 ? 3.2 : 2.3,
          warm: Math.random() < 0.26,
          phase: Math.random() * Math.PI * 2,
          alphaBoost: 0.78 + Math.random() * 0.22
        });
      }
    }
  }

  return particles;
}

export function ScrollShowcaseStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(0);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [activeAct, setActiveAct] = useState<1 | 2>(1);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.42
  });

  useEffect(() => {
    return smoothProgress.on("change", (v) => {
      progressRef.current = v;
      const nextAct: 1 | 2 = v >= 0.5 ? 2 : 1;
      setActiveAct((prev) => (prev === nextAct ? prev : nextAct));
    });
  }, [smoothProgress]);

  // Dense, responsive AB Particle Matrix Canvas for Act 1 (0 -> 0.58)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particles = sampleMonogramParticles();
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    let rafId = 0;
    let time = 0;
    let lastTs = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - lastTs) * 0.001, 0.05);
      lastTs = now;
      if (!pausedRef.current) time += dt;

      const rect = canvas.getBoundingClientRect();
      const cw = rect.width;
      const ch = rect.height;
      ctx.clearRect(0, 0, cw, ch);

      const p = progressRef.current;
      // Starts 62% locked on entry -> 100% locked by p=0.14 -> holds sharp to p=0.45 -> disperses 0.45..0.58
      const rawAssemble = Math.min(1, Math.max(0, p / 0.14));
      const easeAssemble = 0.62 + 0.38 * (1 - Math.pow(1 - rawAssemble, 3));
      const disperse = Math.min(1, Math.max(0, (p - 0.45) / 0.13));
      const easeDisperse = disperse * disperse;
      const masterAlpha = 1 - easeDisperse;

      if (masterAlpha > 0.01) {
        const scaleX = Math.min(cw * 0.36, 310);
        const scaleY = scaleX * 0.54;
        const cx = cw / 2;
        const cy = ch / 2;
        const isLight = themeRef.current === "light";

        // Soft glowing core halo directly behind AB matrix
        const glowRadius = scaleX * 0.95;
        const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, glowRadius);
        if (isLight) {
          grad.addColorStop(0, `rgba(13, 148, 136, ${masterAlpha * 0.14})`);
          grad.addColorStop(0.55, `rgba(234, 88, 12, ${masterAlpha * 0.07})`);
          grad.addColorStop(1, "rgba(0,0,0,0)");
        } else {
          grad.addColorStop(0, `rgba(20, 184, 166, ${masterAlpha * 0.22})`);
          grad.addColorStop(0.55, `rgba(249, 115, 22, ${masterAlpha * 0.11})`);
          grad.addColorStop(1, "rgba(0,0,0,0)");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const baseNx =
            pt.scatterX +
            (pt.homeX - pt.scatterX) * easeAssemble +
            (pt.exitX - pt.homeX) * easeDisperse;
          const baseNy =
            pt.scatterY +
            (pt.homeY - pt.scatterY) * easeAssemble +
            (pt.exitY - pt.homeY) * easeDisperse;

          const shimmerX = Math.sin(time * 2.1 + pt.phase) * 0.9;
          const shimmerY = Math.cos(time * 1.8 + pt.phase) * 0.9;

          const tx = cx + baseNx * scaleX + shimmerX;
          const ty = cy + baseNy * scaleY + shimmerY;

          if (pointer.active && !pausedRef.current) {
            const dx = tx + pt.ox - pointer.x;
            const dy = ty + pt.oy - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 104;
            if (distSq < radius * radius && distSq > 0.1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 11;
              pt.vx += (dx / dist) * force;
              pt.vy += (dy / dist) * force;
            }
          }

          pt.vx += -pt.ox * 0.12;
          pt.vy += -pt.oy * 0.12;
          pt.vx *= 0.8;
          pt.vy *= 0.8;
          pt.ox += pt.vx;
          pt.oy += pt.vy;

          const px = tx + pt.ox;
          const py = ty + pt.oy;
          const a = masterAlpha * pt.alphaBoost;

          if (pt.warm) {
            ctx.fillStyle = isLight
              ? `rgba(234, 88, 12, ${a * 0.95})`
              : `rgba(251, 146, 60, ${a * 0.98})`;
          } else {
            ctx.fillStyle = isLight
              ? `rgba(13, 148, 136, ${a * 0.92})`
              : `rgba(94, 234, 212, ${a * 0.95})`;
          }
          ctx.fillRect(px, py, pt.sizeW, pt.sizeH);
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  // Act 1 transforms: brighter initial readability + subtle parallax drift
  const act1Opacity = useTransform(smoothProgress, [0, 0.06, 0.44, 0.54], [0.85, 1, 1, 0]);
  const line1Opacity = useTransform(smoothProgress, [0, 0.1], [0.68, 1]);
  const line3Opacity = useTransform(smoothProgress, [0.08, 0.24], [0.42, 0.94]);
  const line1X = useTransform(smoothProgress, [0, 0.54], ["-1.5%", "2.5%"]);
  const line3X = useTransform(smoothProgress, [0, 0.54], ["1.5%", "-2.5%"]);
  const previewBgOpacity = useTransform(smoothProgress, [0.02, 0.16, 0.44, 0.54], [0.09, 0.2, 0.2, 0]);

  // Act 2 transforms: Lando-style Portrait Spotlight + Opposing Display Type + Scroll-Drawn Signature
  const act2Opacity = useTransform(smoothProgress, [0.49, 0.6, 0.97, 1], [0, 1, 1, 0.95]);
  const portraitScale = useTransform(smoothProgress, [0.49, 0.7], [0.88, 1]);
  const portraitY = useTransform(smoothProgress, [0.49, 0.7], [38, 0]);
  const marqueeTopX = useTransform(smoothProgress, [0.47, 1], ["6%", "-18%"]);
  const marqueeBotX = useTransform(smoothProgress, [0.47, 1], ["-15%", "9%"]);
  const signatureLength = useTransform(smoothProgress, [0.58, 0.87], [0, 1]);
  const accentFlourishLength = useTransform(smoothProgress, [0.74, 0.92], [0, 1]);
  const signatureDotOpacity = useTransform(smoothProgress, [0.86, 0.93], [0, 1]);

  const handleReplay = () => {
    if (!sectionRef.current) return;
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const handleSkip = () => {
    const target = document.getElementById("projects");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (reducedMotion) {
    return (
      <section className="section-divider bg-surface/40 py-14">
        <div className="section-shell text-center">
          <p className="eyebrow-label">Specializing in AI &amp; Data · FixiTechPRO Co-founder</p>
          <p className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            AHMED BEN ELGHALI
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive scroll showcase"
      className="section-divider relative h-[220vh]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-canvas">
        {/* Subtle Lando-inspired organic topographic contour lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
        >
          <path
            d="M-120 210 C 180 60, 460 320, 760 190 C 1020 80, 1260 270, 1560 140"
            stroke="rgb(var(--accent-teal-soft-rgb))"
            strokeWidth="1.2"
          />
          <path
            d="M-80 420 C 260 280, 480 560, 840 410 C 1100 300, 1320 470, 1540 360"
            stroke="rgb(var(--hairline-rgb))"
            strokeWidth="1"
          />
          <path
            d="M-100 680 C 220 520, 560 790, 920 620 C 1180 500, 1360 680, 1560 580"
            stroke="rgb(var(--accent-warm-soft-rgb))"
            strokeWidth="1.15"
          />
          <path
            d="M180 -40 C 310 180, 190 460, 390 660 C 510 780, 440 920, 520 980"
            stroke="rgb(var(--hairline-rgb))"
            strokeWidth="0.9"
          />
          <path
            d="M1080 -60 C 960 220, 1210 420, 1020 680 C 910 830, 1040 930, 980 990"
            stroke="rgb(var(--accent-teal-soft-rgb))"
            strokeWidth="0.9"
          />
        </svg>

        {/* Subtle ambient FixiTechPRO cockpit glimpse during Act 1 */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: previewBgOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 sm:p-10"
        >
          <div className="relative h-[58vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-hairline/20">
            <Image
              src="/projects/fixitechpro/dashboard.png"
              alt=""
              fill
              sizes="900px"
              className="object-cover object-top blur-[0.8px] saturate-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-canvas" />
          </div>
        </motion.div>

        {/* ACT 1: Monumental typography + Dense Interactive AB Particle Matrix */}
        <motion.div
          style={{ opacity: act1Opacity }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 select-none"
        >
          <div className="flex flex-col items-center text-center leading-[0.88]">
            <motion.span
              style={{ opacity: line1Opacity, x: line1X }}
              className="font-display text-[clamp(2.8rem,11vw,9.4rem)] font-extrabold tracking-[-0.045em] text-ink/80"
            >
              AHMED
            </motion.span>
            <motion.span
              style={{ opacity: line3Opacity, x: line3X }}
              className="text-outline font-display text-[clamp(2.8rem,11vw,9.4rem)] font-extrabold tracking-[-0.045em]"
            >
              BEN ELGHALI
            </motion.span>
          </div>
          <p className="mt-6 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ink-muted">
            Specializing in AI &amp; Data · FixiTechPRO Co-founder
          </p>
        </motion.div>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 z-10 h-full w-full"
        />

        {/* ACT 2: Lando Norris-inspired Portrait Spotlight + Opposing Marquee + Calligraphic Scroll Signature */}
        <motion.div
          style={{ opacity: act2Opacity }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden px-4"
        >
          <div className="mb-5 flex flex-col items-center gap-1 sm:mb-6">
            <span className="font-display text-sm font-extrabold tracking-[-0.03em] text-accent">
              AB
            </span>
            <span className="font-mono text-[0.64rem] uppercase tracking-[0.24em] text-ink-muted">
              AI &amp; Data Student · Co-founder
            </span>
          </div>

          <div className="relative flex w-full items-center justify-center">
            {/* Opposing giant display headlines behind portrait */}
            <div className="pointer-events-none absolute inset-x-0 flex flex-col gap-1 overflow-hidden select-none opacity-95">
              <motion.div
                style={{ x: marqueeTopX }}
                className="whitespace-nowrap font-display text-[clamp(2.4rem,7.6vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-accent"
              >
                SHIPPED IN PRODUCTION · FIXITECHPRO SAAS · REAL CLIENTS · SHIPPED IN PRODUCTION ·
              </motion.div>
              <motion.div
                style={{ x: marqueeBotX }}
                className="whitespace-nowrap font-display text-[clamp(2.4rem,7.6vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink"
              >
                AI &amp; DATA TRACK · AUTOMATION · FULL-STACK · SOUSSE TO GLOBAL · AI &amp; DATA TRACK ·
              </motion.div>
            </div>

            {/* Center Portrait Frame + Scroll-Drawn Calligraphic Signature */}
            <motion.div
              style={{ scale: portraitScale, y: portraitY }}
              className="relative z-10 aspect-[16/11] w-[min(88vw,34rem)] overflow-visible"
            >
              <div
                className={[
                  "relative h-full w-full overflow-hidden rounded-2xl border border-hairline/25 shadow-[0_32px_90px_-20px_rgba(4,16,28,0.55)]",
                  theme === "light"
                    ? "bg-[radial-gradient(ellipse_80%_75%_at_50%_20%,rgba(13,148,136,0.16),rgba(236,242,246,0.96)_62%,#e2ebf1_100%)]"
                    : "bg-[radial-gradient(ellipse_75%_70%_at_50%_20%,rgba(20,184,166,0.24),rgba(15,39,58,0.94)_58%,#091b2a_100%)]"
                ].join(" ")}
              >
                <Image
                  src={profile.portraitSrc}
                  alt="Ahmed Ben Elghali"
                  fill
                  sizes="(min-width: 768px) 540px, 88vw"
                  className="object-contain object-bottom px-6 pt-4 contrast-[1.06] saturate-[0.86]"
                />
                <div
                  className={[
                    "absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t to-transparent",
                    theme === "light" ? "from-[#dce7ee]/90" : "from-[#091b2a]/85"
                  ].join(" ")}
                />
              </div>

              {/* Expressive Calligraphic AB Signature Stroke drawn directly by scroll */}
              <svg
                aria-hidden="true"
                viewBox="0 0 460 340"
                fill="none"
                className="pointer-events-none absolute -inset-y-10 left-1/2 z-20 h-[calc(100%+5rem)] w-[min(94vw,31rem)] -translate-x-1/2 drop-shadow-[0_10px_28px_rgba(249,115,22,0.52)]"
              >
                {/* Primary bold handwritten stroke */}
                <motion.path
                  d="M 108 300 C 142 224, 198 108, 272 28 C 254 96, 214 188, 178 264 C 202 226, 240 166, 278 136 C 306 114, 336 118, 326 144 C 316 170, 266 188, 232 194 C 276 184, 328 192, 316 226 C 304 258, 244 274, 186 258"
                  stroke="rgb(var(--accent-warm-rgb))"
                  strokeWidth="10.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: signatureLength }}
                />
                {/* Crisp inner highlight trace for ink dimension */}
                <motion.path
                  d="M 108 300 C 142 224, 198 108, 272 28 C 254 96, 214 188, 178 264 C 202 226, 240 166, 278 136 C 306 114, 336 118, 326 144 C 316 170, 266 188, 232 194 C 276 184, 328 192, 316 226 C 304 258, 244 274, 186 258"
                  stroke="rgba(255, 237, 213, 0.55)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: signatureLength }}
                />
                {/* Crossbar teal flourish */}
                <motion.path
                  d="M 140 156 C 206 116, 294 86, 362 94 C 382 96, 376 122, 344 146"
                  stroke="rgb(var(--accent-teal-soft-rgb))"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ pathLength: accentFlourishLength }}
                />
                <motion.circle
                  cx="354"
                  cy="250"
                  r="6.5"
                  fill="rgb(var(--accent-warm-soft-rgb))"
                  style={{ opacity: signatureDotOpacity }}
                />
              </svg>
            </motion.div>
          </div>
        </motion.div>

        {/* Minimal Floating Control Dock with Live Act Indicator */}
        <div
          role="toolbar"
          aria-label="Scroll showcase controls"
          className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-hairline/25 bg-surface/90 p-1.5 shadow-card backdrop-blur-md"
        >
          <button
            type="button"
            onClick={handleReplay}
            title="Replay showcase"
            aria-label="Replay showcase"
            className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-white transition hover:brightness-110"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((prev) => !prev)}
            title={paused ? "Resume motion" : "Pause motion"}
            aria-label={paused ? "Resume motion" : "Pause motion"}
            aria-pressed={paused}
            className="grid h-10 w-10 place-items-center rounded-xl text-ink-secondary transition hover:bg-surface-elevated hover:text-ink"
          >
            {paused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <span
            aria-live="polite"
            className="hidden items-center gap-1.5 px-2.5 font-mono text-[0.68rem] text-ink-muted sm:inline-flex"
          >
            <span className="font-semibold text-tealx-soft">0{activeAct}</span>
            <span>/ 02</span>
          </span>
          <button
            type="button"
            onClick={handleSkip}
            title="Skip to projects"
            aria-label="Skip to projects"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 font-mono text-[0.7rem] font-medium text-ink-secondary transition hover:bg-surface-elevated hover:text-ink"
          >
            <span>Skip</span>
            <ArrowDown className="h-3.5 w-3.5 text-tealx-soft" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
