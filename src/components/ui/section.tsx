"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  divider?: boolean;
  tinted?: boolean;
  children: ReactNode;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  className = ""
}: SectionHeaderProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={["mb-10 sm:mb-12", className].join(" ")}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <p className="eyebrow-label">{eyebrow}</p>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              initial={reducedMotion ? false : { y: "100%", opacity: 0, filter: "blur(6px)" }}
              whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
              className="mt-2.5 text-balance font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
            >
              {title}
            </motion.h2>
          </div>
        </div>
        {description && (
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.2, 0.8, 0.2, 1] }}
            className="max-w-md text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]"
          >
            {description}
          </motion.p>
        )}
      </div>

      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.78, ease: [0.2, 0.8, 0.2, 1] }}
        className="mt-6 h-px w-full origin-left bg-gradient-to-r from-accent/65 via-tealx-soft/40 to-transparent"
      />
    </div>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  divider = true,
  tinted = false,
  children
}: SectionProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      className={[
        "scroll-mt-24 py-16 sm:py-24",
        divider ? "section-divider" : "",
        tinted ? "section-tinted" : ""
      ].join(" ")}
    >
      <motion.div
        className="section-shell"
        initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.985, filter: "blur(6px)" }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.65, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        {children}
      </motion.div>
    </section>
  );
}
