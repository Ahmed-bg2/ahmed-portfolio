"use client";

import type { CSSProperties } from "react";
import {
  BarChart3,
  Bot,
  BrainCircuit,
  ChartLine,
  Cloud,
  Code2,
  Database,
  Layers,
  ScanText,
  Sparkles,
  Volume2,
  Workflow
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import {
  siC,
  siDocker,
  siFlask,
  siGit,
  siJavascript,
  siJupyter,
  siLinux,
  siMongodb,
  siN8n,
  siNextdotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPhp,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siTypescript
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { Section } from "@/components/ui/section";

type TechIcon =
  | { type: "simple"; icon: SimpleIcon; brandHex?: string }
  | { type: "lucide"; icon: LucideIcon; brandHex: string };

type SkillGroup = {
  code: string;
  title: string;
  summary: string;
  items: string[];
};

const techIcons: Record<string, TechIcon> = {
  TypeScript: { type: "simple", icon: siTypescript },
  JavaScript: { type: "simple", icon: siJavascript },
  React: { type: "simple", icon: siReact },
  "Next.js": { type: "simple", icon: siNextdotjs, brandHex: "#f8fafc" },
  "Tailwind CSS": { type: "simple", icon: siTailwindcss },
  Python: { type: "simple", icon: siPython },
  Flask: { type: "simple", icon: siFlask, brandHex: "#5eead4" },
  PHP: { type: "simple", icon: siPhp },
  PyTorch: { type: "simple", icon: siPytorch },
  TensorFlow: { type: "simple", icon: siTensorflow },
  "Scikit-learn": { type: "simple", icon: siScikitlearn },
  Pandas: { type: "simple", icon: siPandas, brandHex: "#818cf8" },
  NumPy: { type: "simple", icon: siNumpy, brandHex: "#38bdf8" },
  Jupyter: { type: "simple", icon: siJupyter },
  Matplotlib: { type: "lucide", icon: ChartLine, brandHex: "#38bdf8" },
  Seaborn: { type: "lucide", icon: BarChart3, brandHex: "#5eead4" },
  n8n: { type: "simple", icon: siN8n },
  "AI Agents": { type: "lucide", icon: Bot, brandHex: "#fb923c" },
  "OpenAI API": { type: "lucide", icon: Bot, brandHex: "#10b981" },
  "RAG / Embeddings": { type: "lucide", icon: BrainCircuit, brandHex: "#fb923c" },
  ElevenLabs: { type: "lucide", icon: Volume2, brandHex: "#fb923c" },
  "Workflow Automation": { type: "lucide", icon: Workflow, brandHex: "#2dd4bf" },
  "Tesseract OCR": { type: "lucide", icon: ScanText, brandHex: "#38bdf8" },
  PostgreSQL: { type: "simple", icon: siPostgresql },
  MongoDB: { type: "simple", icon: siMongodb },
  Supabase: { type: "simple", icon: siSupabase },
  SQLite: { type: "simple", icon: siSqlite },
  SQL: { type: "lucide", icon: Database, brandHex: "#38bdf8" },
  Dataverse: { type: "lucide", icon: Database, brandHex: "#34d399" },
  AWS: { type: "lucide", icon: Cloud, brandHex: "#f59e0b" },
  Docker: { type: "simple", icon: siDocker },
  "Power Pages": { type: "lucide", icon: Layers, brandHex: "#818cf8" },
  "Power Apps": { type: "lucide", icon: Layers, brandHex: "#c084fc" },
  "Power Automate": { type: "lucide", icon: Sparkles, brandHex: "#38bdf8" },
  Git: { type: "simple", icon: siGit },
  Linux: { type: "simple", icon: siLinux, brandHex: "#facc15" },
  Java: { type: "simple", icon: siOpenjdk, brandHex: "#fb923c" },
  C: { type: "simple", icon: siC }
};

const skillGroups: SkillGroup[] = [
  {
    code: "01",
    title: "AI, ML & Agents",
    summary: "Machine learning, deep learning, RAG workflows, voice AI, and n8n automation.",
    items: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "OpenAI API",
      "RAG / Embeddings",
      "n8n",
      "AI Agents",
      "ElevenLabs",
      "Tesseract OCR"
    ]
  },
  {
    code: "02",
    title: "Data Science & Databases",
    summary: "Data analysis, visualization workflows, and relational + NoSQL database modeling.",
    items: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Jupyter",
      "SQL",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "SQLite"
    ]
  },
  {
    code: "03",
    title: "Full-Stack & Web",
    summary: "Modern web applications, responsive UI systems, and backend APIs.",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "Python", "Flask", "PHP"]
  },
  {
    code: "04",
    title: "Cloud, Platforms & Core CS",
    summary: "Cloud infrastructure, containers, Microsoft Power Platform, and systems foundations.",
    items: [
      "AWS",
      "Docker",
      "Power Pages",
      "Power Apps",
      "Power Automate",
      "Dataverse",
      "Git",
      "Linux",
      "Java",
      "C"
    ]
  }
];

function getBrandColor(name: string) {
  const entry = techIcons[name];
  if (!entry) return "#5eead4";
  if (entry.type === "simple") {
    return entry.brandHex ?? `#${entry.icon.hex}`;
  }
  return entry.brandHex;
}

function TechBadgeIcon({ name }: { name: string }) {
  const entry = techIcons[name];
  if (!entry) {
    return <Code2 className="h-4 w-4" aria-hidden="true" />;
  }
  if (entry.type === "simple") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d={entry.icon.path} />
      </svg>
    );
  }
  const Icon = entry.icon;
  return <Icon className="h-4 w-4" aria-hidden="true" />;
}

export function SkillsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <Section
      id="skills"
      eyebrow="04 / Skills & Stack"
      title="The technical toolkit."
      description="Everything visible at a glance — the languages, frameworks, data layers, and automation tools I use to ship."
      tinted
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <ReflectiveCard className="flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-tealx-soft">
                    {group.code} / Capability
                  </span>
                  <span className="font-mono text-[0.7rem] text-ink-muted">
                    {group.items.length} tools
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {group.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-hairline/15 pt-5">
                {group.items.map((skill) => {
                  const brandColor = getBrandColor(skill);
                  return (
                    <span
                      key={skill}
                      style={{ "--brand-color": brandColor } as CSSProperties}
                      className="group/chip inline-flex items-center gap-2 rounded-xl border border-hairline/20 bg-surface-elevated/75 px-3.5 py-2 text-xs font-semibold text-ink transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:border-accent-soft/55 hover:bg-surface hover:shadow-md"
                    >
                      <span className="text-tealx-soft transition-all duration-300 group-hover/chip:scale-110 group-hover/chip:text-[var(--brand-color)]">
                        <TechBadgeIcon name={skill} />
                      </span>
                      <span>{skill}</span>
                    </span>
                  );
                })}
              </div>
            </ReflectiveCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
