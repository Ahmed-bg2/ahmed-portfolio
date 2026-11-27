"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { ReflectiveHeroCanvas } from "@/components/ui/reflective-hero-canvas";
import { useTheme } from "@/components/ui/theme-provider";
import { heroProof, profile } from "@/lib/portfolio";

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Africa/Tunis",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(new Date());
        setLocalTime(formatted);
      } catch {
        setLocalTime("");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const contentY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -42]);
  const portraitY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [0, -64]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], reducedMotion ? [1, 1] : [1, 0.25]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative scroll-mt-24 overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32"
    >
      {/* Living WebGL reflective ocean-teal & warm-amber shader */}
      <ReflectiveHeroCanvas />

      {/* Architectural vertical hairline rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden lg:block"
      >
        <div className="section-shell relative h-full">
          <span className="absolute left-0 top-0 h-full w-px bg-hairline/10" />
          <span className="absolute left-1/3 top-0 h-full w-px bg-hairline/10" />
          <span className="absolute left-2/3 top-0 h-full w-px bg-hairline/10" />
          <span className="absolute right-0 top-0 h-full w-px bg-hairline/10" />
        </div>
      </div>

      <motion.div
        style={{ opacity: heroOpacity }}
        className="section-shell relative z-10 will-change-transform"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.16fr_0.84fr] lg:gap-12">
          <motion.div
            style={{ y: contentY }}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-tealx-soft/30 bg-tealx/15 px-3.5 py-1.5 font-mono text-[0.72rem] font-medium text-tealx-soft backdrop-blur-md">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tealx-soft opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-tealx-soft" />
                </span>
                <span className="truncate">{profile.availability}</span>
              </div>
              <span
                className="hidden h-px w-6 bg-hairline/30 sm:inline-block"
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" />
                {profile.location}
                {localTime ? ` · ${localTime} GMT+1` : " · GMT+1"}
              </span>
            </div>

            <h1 className="mt-6 font-display text-5xl font-bold leading-[0.94] tracking-[-0.045em] sm:text-7xl lg:text-[4.85rem]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="block text-ink"
                >
                  Ahmed
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: "100%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="text-outline block"
                >
                  Ben Elghali
                  <span className="text-accent" style={{ WebkitTextStroke: "0px" }}>
                    .
                  </span>
                </motion.span>
              </span>
            </h1>

            <p className="mt-5 font-display text-lg font-semibold tracking-[-0.015em] text-tealx-soft sm:text-xl">
              {profile.title}
            </p>

            <p className="mt-3.5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                Explore projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-secondary">
                Get in touch
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {profile.cvUrl && (
                <a href={profile.cvUrl} download className="btn-secondary">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download CV
                </a>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="btn-ghost-icon"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="btn-ghost-icon"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={profile.emailHref} aria-label="Send email" className="btn-ghost-icon">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            style={{ y: portraitY }}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-md lg:max-w-none"
          >
            <ReflectiveCard tilt interactive={false} className="rounded-3xl">
              <div className="flex items-center justify-between border-b border-hairline/15 px-5 py-3.5">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-muted">
                  Profile / 2026
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-soft/35 bg-accent/15 px-2.5 py-0.5 font-mono text-[0.68rem] font-semibold text-accent-soft">
                  FixiTechPRO Co-founder
                </span>
              </div>

              <div
                className={[
                  "relative aspect-[4/4.3] w-full overflow-hidden",
                  theme === "light"
                    ? "bg-[radial-gradient(ellipse_75%_65%_at_78%_18%,rgba(234,88,12,0.16),transparent_58%),radial-gradient(ellipse_75%_65%_at_18%_82%,rgba(13,148,136,0.18),transparent_62%),linear-gradient(155deg,#eef4f8_0%,#e2ebf1_58%,#d6e4ed_100%)]"
                    : "bg-[radial-gradient(ellipse_75%_65%_at_78%_18%,rgba(249,115,22,0.26),transparent_58%),radial-gradient(ellipse_75%_65%_at_18%_82%,rgba(20,184,166,0.28),transparent_62%),linear-gradient(155deg,#12324a_0%,#0c2336_55%,#091b2a_100%)]"
                ].join(" ")}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(var(--hairline-rgb)/0.1)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--hairline-rgb)/0.1)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_at_50%_38%,black_20%,transparent_75%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 top-6 h-52 w-52 rounded-full bg-accent/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-10 bottom-10 h-48 w-48 rounded-full bg-tealx/25 blur-3xl"
                />
                <Image
                  src={profile.portraitSrc}
                  alt="Portrait of Ahmed Ben Elghali"
                  fill
                  priority
                  sizes="(min-width: 1024px) 440px, (min-width: 640px) 420px, 92vw"
                  className="object-contain object-bottom px-4 pt-4 drop-shadow-[0_22px_38px_rgba(4,16,28,0.52)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-surface via-surface/55 to-transparent"
                />
              </div>

              <div className="grid grid-cols-2 divide-x divide-hairline/15 border-t border-hairline/15 bg-surface/90">
                <div className="px-5 py-3.5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                    Focus
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink sm:text-[0.82rem]">
                    AI &amp; Data · Full-Stack
                  </p>
                </div>
                <div className="px-5 py-3.5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                    Education
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink sm:text-[0.82rem]">
                    EPI Digital School
                  </p>
                </div>
              </div>
            </ReflectiveCard>
          </motion.div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 border-t border-hairline/15 pt-8 sm:mt-16 sm:grid-cols-4 sm:gap-6">
          {heroProof.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="font-display text-xl font-bold tracking-[-0.025em] text-ink sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-ink-muted sm:text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
