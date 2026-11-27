"use client";

import Link from "next/link";
import { ArrowUpRight, Award, BrainCircuit, Cloud, Network, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { Section } from "@/components/ui/section";
import { certifications } from "@/lib/certifications";
import type { CertificationAccent } from "@/lib/certifications";

const accentIconMap: Record<CertificationAccent, LucideIcon> = {
  nvidia: BrainCircuit,
  cisco: Network,
  networking: Network,
  cybersecurity: ShieldCheck,
  aws: Cloud
};

export function CertificationsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <Section
      id="certifications"
      eyebrow="05 / Credentials"
      title="Certifications."
      description="Verified credentials across deep learning, cloud foundations, networking, and cybersecurity — each paired with its official certificate."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {certifications.map((cert, index) => {
          const Icon = accentIconMap[cert.accent] ?? Award;
          return (
            <motion.div
              key={cert.slug}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className={["h-full", index === 0 ? "md:col-span-2" : ""].join(" ")}
            >
              <Link href={`/certifications/${cert.slug}`} className="group block h-full">
                <ReflectiveCard className="flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-tealx-soft/30 bg-tealx/15 text-tealx-soft">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="meta-pill">{cert.issued}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-ink-muted transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                      0{index + 1} · {cert.provider}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-xl">
                      {cert.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline/15 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-hairline/20 bg-surface-elevated/70 px-2.5 py-0.5 font-mono text-[0.68rem] text-ink-secondary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-xs font-semibold text-accent-soft">
                      View certificate →
                    </span>
                  </div>
                </ReflectiveCard>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
