"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap, MapPin } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { Section } from "@/components/ui/section";
import { education, experiences } from "@/lib/portfolio";

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 78%", "end 60%"]
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <Section
      id="experience"
      eyebrow="02 / Experience & Education"
      title="The journey so far."
      description="From hands-on PC diagnostics to enterprise platforms, AI workflow automation, and co-founding FixiTechPRO."
      tinted
    >
      <div className="grid gap-8 lg:grid-cols-[1.45fr_0.75fr] lg:items-start">
        <div ref={timelineRef} className="relative space-y-4">
          {/* Static subtle guide track */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-4 top-6 hidden w-px bg-hairline/15 sm:block"
          />
          {/* Live scroll-drawn glowing timeline spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reducedMotion ? 1 : lineScale }}
            className="absolute bottom-6 left-4 top-6 hidden w-px origin-top bg-gradient-to-b from-accent via-tealx-soft to-accent-soft sm:block"
          />

          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${exp.role}-${exp.period}`}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative sm:pl-11"
            >
              {/* Scroll-illuminating timeline milestone node */}
              <motion.div
                aria-hidden="true"
                initial={reducedMotion ? false : { scale: 0.6, opacity: 0.4 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={[
                  "absolute left-2.5 top-7 hidden h-3 w-3 rounded-full border sm:block",
                  exp.current
                    ? "border-accent-soft bg-accent shadow-[0_0_0_5px_rgba(249,115,22,0.18),0_0_18px_rgba(249,115,22,0.85)]"
                    : "border-tealx-soft bg-tealx shadow-[0_0_0_4px_rgba(20,184,166,0.15),0_0_14px_rgba(94,234,212,0.65)]"
                ].join(" ")}
              />

              <ReflectiveCard
                className={[
                  "rounded-2xl p-5 sm:p-6",
                  exp.current ? "!border-accent-soft/45" : ""
                ].join(" ")}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    {exp.logoSrc ? (
                      <div
                        className={[
                          "relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-hairline/20",
                          exp.logoFit === "cover" ? "bg-surface-elevated" : "bg-white"
                        ].join(" ")}
                      >
                        <Image
                          src={exp.logoSrc}
                          alt={`${exp.company} logo`}
                          fill
                          sizes="44px"
                          className={
                            exp.logoFit === "cover" ? "object-cover" : "object-contain p-1.5"
                          }
                        />
                      </div>
                    ) : (
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-tealx-soft/25 bg-tealx/10 text-tealx-soft">
                        <Briefcase className="h-4 w-4" aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-tealx-soft">
                          0{index + 1} · {exp.kind}
                        </span>
                        {exp.current && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-accent-soft/35 bg-accent/15 px-2 py-0.5 font-mono text-[0.64rem] font-semibold text-accent-soft">
                            ● Current
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold tracking-[-0.02em] text-ink sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-ink-secondary">
                        {exp.company}
                        {exp.companyFullName ? ` (${exp.companyFullName})` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 sm:text-right">
                    <span className="font-mono text-xs font-medium text-ink">{exp.period}</span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 font-mono text-[0.68rem] text-ink-muted sm:justify-end">
                        <MapPin className="h-3 w-3 shrink-0 text-accent-soft" aria-hidden="true" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {exp.description}
                </p>

                <ul className="mt-3.5 space-y-2">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2.5 text-sm leading-relaxed text-ink-secondary/95"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-soft"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/15 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-hairline/20 bg-surface-elevated/70 px-2.5 py-0.5 font-mono text-[0.68rem] text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {exp.projectSlug && (
                    <Link
                      href={`/projects/${exp.projectSlug}`}
                      className="inline-flex min-h-[36px] items-center gap-1 font-mono text-xs font-semibold text-accent-soft transition hover:text-ink"
                    >
                      Related project
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </ReflectiveCard>
            </motion.article>
          ))}
        </div>

        <motion.aside
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:sticky lg:top-24"
        >
          <ReflectiveCard interactive={false} className="rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-tealx-soft">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Education
            </div>

            <div className="mt-5 flex items-center gap-4">
              <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-hairline/20 bg-white p-2">
                <Image
                  src={education.logoSrc}
                  alt={`${education.school} logo`}
                  fill
                  sizes="80px"
                  className="object-contain p-1.5"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {education.school}
                </h3>
                <p className="font-mono text-xs text-ink-muted">{education.period}</p>
              </div>
            </div>

            <div className="mt-5 space-y-1">
              <p className="text-sm font-semibold text-ink">{education.degree}</p>
              <p className="text-sm font-semibold text-accent-soft">{education.specialty}</p>
              <p className="font-mono text-xs text-ink-muted">
                {education.stage} · {education.location}
              </p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              {education.description}
            </p>

            <ul className="mt-4 space-y-2.5 border-t border-hairline/15 pt-4">
              {education.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tealx-soft"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ReflectiveCard>
        </motion.aside>
      </div>
    </Section>
  );
}
