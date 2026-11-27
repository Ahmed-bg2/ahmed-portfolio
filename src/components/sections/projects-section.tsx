"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Camera, ExternalLink, Globe, Workflow } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArselaWorkflowDiagram } from "@/components/projects/arsela-workflow-diagram";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { Section } from "@/components/ui/section";
import { projects } from "@/lib/portfolio";
import type { Project } from "@/lib/portfolio";

export function ProjectsSection() {
  const featured = projects.find((project) => project.featured) ?? projects[0];
  const secondary = projects.filter((project) => project.slug !== featured.slug);

  return (
    <Section
      id="projects"
      eyebrow="01 / Selected Work"
      title="Projects built for real needs."
      description="B2B SaaS products, AI automation workflows, and web platforms — shown with real interfaces and clear architecture."
    >
      <div className="space-y-6">
        <FeaturedProjectCard project={featured} />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {secondary.map((project, index) => (
            <SecondaryProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </Section>
  );
}

function FeaturedProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const screens = [
    { label: "Dashboard", path: "operations-cockpit", src: "/projects/fixitechpro/dashboard.png" },
    { label: "POS", path: "point-of-sale", src: "/projects/fixitechpro/point-of-sale.png" },
    { label: "AI Center", path: "ai-analysis-center", src: "/projects/fixitechpro/analytics.png" },
    { label: "Landing", path: "product-landing", src: "/projects/fixitechpro/landing.png" }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeScreen = screens[activeIndex] ?? screens[0];

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-12, 12]);

  return (
    <motion.div
      ref={cardRef}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <ReflectiveCard className="group rounded-3xl">
        <div className="grid lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-soft/40 bg-accent/15 px-3 py-1 font-mono text-[0.7rem] font-semibold text-accent-soft">
                  01 / Featured · {project.status}
                </span>
                {project.multilingual && (
                  <span className="meta-pill">
                    <Globe className="h-3 w-3 text-tealx-soft" aria-hidden="true" />
                    {project.multilingual}
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl lg:text-4xl">
                {project.name}
              </h3>
              <p className="mt-1.5 font-mono text-xs text-tealx-soft">{project.role}</p>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="meta-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-hairline/15 pt-6">
              <Link href={`/projects/${project.slug}`} className="btn-primary">
                Explore case study
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Visit live site
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link href="/?topic=FixiTechPRO+Demo#contact" className="btn-secondary">
                  Request demo
                </Link>
              )}
            </div>
          </div>

          <div className="relative border-t border-hairline/15 bg-chrome/70 p-4 sm:p-6 lg:border-l lg:border-t-0">
            {/* Subtle ambient orange + teal flagship reflection behind window */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-tealx/15 blur-3xl"
            />

            <div className="relative overflow-hidden rounded-2xl border border-hairline/25 bg-canvas shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline/15 bg-surface px-3.5 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-tealx/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-hairline/30" />
                </div>

                {/* Interactive screen switcher */}
                <div
                  role="tablist"
                  aria-label="FixiTechPRO screen previews"
                  className="flex items-center gap-1 rounded-full border border-hairline/15 bg-chrome/80 p-0.5"
                >
                  {screens.map((screen, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={screen.label}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIndex(idx)}
                        className={[
                          "relative rounded-full px-2.5 py-1 font-mono text-[0.65rem] font-medium transition",
                          isActive ? "text-white" : "text-ink-muted hover:text-ink"
                        ].join(" ")}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="fixitech-preview-tab"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-accent shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{screen.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden bg-surface-elevated"
                aria-label={`Open ${project.name} case study (${activeScreen.label})`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScreen.src}
                    style={{ y: imageY }}
                    initial={reducedMotion ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1.01 }}
                    exit={reducedMotion ? undefined : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="relative h-full w-full will-change-transform"
                  >
                    <Image
                      src={activeScreen.src}
                      alt={`${project.name} — ${activeScreen.label}`}
                      fill
                      sizes="(min-width: 1024px) 580px, 100vw"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-hairline/25 bg-canvas/85 px-3 py-1 font-mono text-[0.66rem] font-medium text-ink backdrop-blur-md">
                  <Camera className="h-3 w-3 text-accent-soft" aria-hidden="true" />
                  {project.gallery.length + (project.aiCenter ? 1 : 0)} screens
                </span>
              </Link>
            </div>
          </div>
        </div>
      </ReflectiveCard>
    </motion.div>
  );
}

function SecondaryProjectCard({ project, index }: { project: Project; index: number }) {
  const reducedMotion = useReducedMotion();
  const screenCount = project.gallery.length;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <ReflectiveCard className="group flex h-full flex-col rounded-2xl">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block border-b border-hairline/15 bg-chrome/80"
          aria-label={`Inspect ${project.name}`}
        >
          <div className="flex items-center justify-between border-b border-hairline/15 bg-surface/90 px-3.5 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-accent/65" />
              <span className="h-2 w-2 rounded-full bg-tealx/65" />
              <span className="h-2 w-2 rounded-full bg-hairline/25" />
            </div>
            <span className="truncate font-mono text-[0.64rem] text-ink-muted">
              0{index + 2} / {project.year}
            </span>
          </div>

          {project.coverType === "diagram" ? (
            <div className="relative">
              <ArselaWorkflowDiagram compact />
              <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-teal-300/30 bg-[#091b2a]/85 px-2.5 py-0.5 font-mono text-[0.62rem] font-medium text-teal-200 backdrop-blur-md">
                <Workflow className="h-3 w-3" aria-hidden="true" />
                Interactive n8n flow
              </span>
            </div>
          ) : (
            project.previewImage && (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
                <Image
                  src={project.previewImage}
                  alt={`${project.name} interface preview`}
                  fill
                  sizes="(min-width: 1024px) 360px, (min-width: 768px) 48vw, 100vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-[1.05]"
                />
                {screenCount > 0 && (
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-hairline/25 bg-canvas/85 px-2.5 py-0.5 font-mono text-[0.62rem] font-medium text-ink backdrop-blur-md">
                    <Camera className="h-3 w-3 text-accent-soft" aria-hidden="true" />
                    {screenCount} screens
                  </span>
                )}
              </div>
            )
          )}
        </Link>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-tealx-soft">
            {project.category}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
            {project.name}
          </h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-secondary">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-hairline/20 bg-surface-elevated/70 px-2.5 py-0.5 font-mono text-[0.68rem] text-ink-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 border-t border-hairline/15 pt-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-ink transition group-hover:text-accent-soft"
            >
              View case study
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </ReflectiveCard>
    </motion.div>
  );
}
