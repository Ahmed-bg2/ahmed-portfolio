import { ArrowUpRight, Compass, Download, Globe2, Languages, Layers, Sparkles } from "lucide-react";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { Section } from "@/components/ui/section";
import { education, profile } from "@/lib/portfolio";

const dossierFacts = [
  {
    label: "Currently",
    value: "Co-founder · Growth & Software Engineer · FixiTechPRO",
    icon: Sparkles
  },
  {
    label: "Studies",
    value: `${education.stage} · ${education.school}`,
    icon: Layers
  },
  {
    label: "Specialty",
    value: education.specialty,
    icon: Compass
  },
  {
    label: "Languages",
    value: profile.languages.join(" · "),
    icon: Languages
  },
  {
    label: "Based in",
    value: `${profile.location} (Remote-friendly)`,
    icon: Globe2
  }
];

export function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="03 / About"
      title="Built from the ground up."
      description="I care most about software that solves messy, real-world operational problems — not demos that only live in slides."
    >
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <ReflectiveCard interactive={false} className="rounded-3xl p-6 sm:p-8">
          <p className="font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
            My path into software started on a repair bench, not a whiteboard — watching real
            businesses wrestle with paper logs and fragmented tools.
          </p>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
            <p>
              In 2024, I spent my first internship diagnosing and repairing computers at SBI. A
              year later, I came back as a Full-Stack Developer Intern to digitize that exact
              workshop workflow — which grew into{" "}
              <span className="font-semibold text-ink">FixiTechPRO</span>, the B2B SaaS ERP startup
              I co-founded. Alongside my partner leading core development, I drive field growth
              and sales across Tunisia — turning shop-floor client requests directly into shipped
              features and production fixes.
            </p>
            <p>
              Alongside building FixiTechPRO, I&apos;m completing my{" "}
              <span className="font-semibold text-ink">
                Computer Engineering degree (AI &amp; Data Engineering track)
              </span>{" "}
              at EPI Digital School and applying AI automation in industry — from designing an
              independent <span className="font-semibold text-ink">n8n AI reception assistant</span>{" "}
              at ARSELA Technologies to building corporate web and data workflows on Microsoft Power
              Platform at HM Consult.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-hairline/15 pt-6">
            <a href="#contact" className="btn-primary">
              Discuss an opportunity
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="btn-secondary">
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            )}
          </div>
        </ReflectiveCard>

        <ReflectiveCard interactive={false} className="rounded-3xl p-6 sm:p-8">
          <p className="eyebrow-label">Quick Dossier</p>
          <dl className="mt-5 divide-y divide-hairline/15">
            {dossierFacts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0"
              >
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-tealx-soft/25 bg-tealx/10 text-tealx-soft">
                  <fact.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-ink">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-6 rounded-2xl border border-accent-soft/30 bg-accent/10 p-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-accent-soft">
              What I&apos;m Looking For
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              AI &amp; Data Engineering or Full-Stack internships, high-ownership product roles, and
              meaningful technical collaborations.
            </p>
          </div>
        </ReflectiveCard>
      </div>
    </Section>
  );
}
