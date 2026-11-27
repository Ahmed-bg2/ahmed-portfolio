import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Lock,
  MessageSquare
} from "lucide-react";
import { ArselaWorkflowDiagram } from "@/components/projects/arsela-workflow-diagram";
import { KiaJourneyShowcase } from "@/components/projects/kia-journey-showcase";
import { ZoomableImage } from "@/components/ui/image-lightbox";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { getProjectBySlug, projects } from "@/lib/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const schoolProModules = [
  {
    title: "Administrator Dashboard",
    description:
      "Central workspace for managing students, classes, subjects, schedules, grades, and attendance reports.",
    icon: LayoutDashboard,
    image: "/projects/SchoolPro/dashbord-admin.png",
    features: [
      "Student enrollment & records",
      "Classes & academic levels",
      "Subjects & teacher assignment",
      "Grade entry & pass/fail charts",
      "Attendance & report cards"
    ]
  },
  {
    title: "Student Portal",
    description:
      "Role-gated student interface giving direct access to personal grades, attendance, and academic progress.",
    icon: GraduationCap,
    image: "/projects/SchoolPro/dashbord-etd.png",
    features: [
      "Personal grade averages",
      "Attendance tracking",
      "Course & schedule access",
      "Real-time academic visibility"
    ]
  }
];

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} | Ahmed Ben Elghali`,
      description: project.description,
      images: project.previewImage ? [{ url: project.previewImage }] : undefined
    }
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const isFixiTech = project.slug === "fixitechpro";
  const isSchoolPro = project.slug === "schoolpro";
  const isKia = project.slug === "kia-appointment-booking-system";
  const isArsela = project.slug === "arsela-ai-reception-assistant";

  const inquiryHref = isFixiTech
    ? "/?topic=FixiTechPRO+Demo#contact"
    : "/?topic=Collaboration#contact";

  const heroGalleryMatch = project.gallery.find((item) => item.src === project.previewImage);
  const remainingGallery = project.gallery.filter((item) => item.src !== project.previewImage);

  const engineeringBreakdown = [
    { label: "01 / Problem", title: "The bottleneck", body: project.problem },
    { label: "02 / Solution", title: "What was built", body: project.solution },
    { label: "03 / Architecture", title: "Under the hood", body: project.architecture },
    { label: "04 / Outcome", title: "Impact & status", body: project.outcome }
  ];

  return (
    <main className="pb-20 pt-24 sm:pb-28 sm:pt-28">
      <div className="section-shell space-y-12 sm:space-y-16">
        <div>
          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline/20 bg-surface/80 px-4 text-sm font-medium text-ink-secondary transition hover:border-accent-soft/50 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All projects
          </Link>

          <header className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow-label">Case Study / 0{index + 1}</span>
                <span className="meta-pill">{project.status}</span>
                <span className="meta-pill">{project.year}</span>
                {project.multilingual && (
                  <span className="meta-pill">
                    <Globe className="h-3 w-3 text-tealx-soft" aria-hidden="true" />
                    {project.multilingual}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.035em] text-ink sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {project.longDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="meta-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Open live product
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  Source code
                </a>
              ) : (
                <Link href={inquiryHref} className="btn-primary">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  {isFixiTech ? "Request a live demo" : "Request walkthrough"}
                </Link>
              )}
              {project.repoVisibility === "private" && (
                <span className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-hairline/20 bg-surface px-4 font-mono text-xs text-ink-muted">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Private repository
                </span>
              )}
            </div>
          </header>

          <dl className="mt-8 grid gap-4 border-y border-hairline/15 py-5 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                My Role
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                Category
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{project.category}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-ink-muted">
                Timeline
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{project.year}</dd>
            </div>
          </dl>
        </div>

        {/* Hero Visual */}
        <section aria-label="Project showcase">
          {project.coverType === "diagram" ? (
            <ArselaWorkflowDiagram />
          ) : (
            project.previewImage && (
              <ReflectiveCard interactive={false} className="rounded-3xl">
                <div className="flex items-center justify-between border-b border-hairline/15 bg-surface px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-tealx/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-hairline/30" />
                  </div>
                  <span className="font-mono text-xs text-ink-muted">
                    {heroGalleryMatch?.title ?? project.name}
                  </span>
                  <span className="font-mono text-[0.68rem] text-accent-soft">Click to zoom</span>
                </div>
                <div className="bg-chrome/80 p-3 sm:p-5">
                  <ZoomableImage
                    src={project.previewImage}
                    alt={heroGalleryMatch?.title ?? project.name}
                    caption={heroGalleryMatch?.description ?? project.description}
                    width={isFixiTech ? 1280 : 1919}
                    height={isFixiTech ? 720 : 929}
                    priority
                    className="rounded-xl border border-hairline/20 object-contain"
                  />
                </div>
                {heroGalleryMatch && (
                  <div className="border-t border-hairline/15 px-5 py-4 sm:px-6">
                    <p className="font-display text-sm font-semibold text-ink">
                      {heroGalleryMatch.title}
                    </p>
                    <p className="mt-1 text-sm text-ink-secondary">
                      {heroGalleryMatch.description}
                    </p>
                  </div>
                )}
              </ReflectiveCard>
            )
          )}
        </section>

        {/* Engineering Case Study Breakdown */}
        <section id="case-study" aria-labelledby="case-study-title">
          <p className="eyebrow-label">Engineering Breakdown</p>
          <h2
            id="case-study-title"
            className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
          >
            How it was designed and shipped
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {engineeringBreakdown.map((item) => (
              <ReflectiveCard key={item.label} className="rounded-2xl p-6">
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-tealx-soft">
                  {item.label}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{item.body}</p>
              </ReflectiveCard>
            ))}
          </div>
        </section>

        {/* ARSELA Workflow Step Details */}
        {isArsela && project.workflowSteps && (
          <section aria-labelledby="arsela-steps-title">
            <p className="eyebrow-label">Automation Pipeline</p>
            <h2
              id="arsela-steps-title"
              className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
            >
              Inside the n8n workflow
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.workflowSteps.map((node) => (
                <li key={node.step}>
                  <ReflectiveCard className="h-full rounded-2xl p-6">
                    <span className="font-mono text-xs text-accent-soft">Step {node.step}</span>
                    <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                      {node.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{node.detail}</p>
                  </ReflectiveCard>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* FixiTechPRO AI Center Spotlight */}
        {project.aiCenter && (
          <ReflectiveCard interactive={false} className="rounded-3xl p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-accent-soft">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  Intelligence Engine
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                  {project.aiCenter.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[0.95rem]">
                  {project.aiCenter.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {project.aiCenter.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                    >
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-tealx/15 text-tealx-soft">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-hairline/20 bg-chrome/80 p-2.5">
                <ZoomableImage
                  src={project.aiCenter.image}
                  alt={project.aiCenter.title}
                  caption="AI-driven operational health score, stock intelligence, and strategic recommendations"
                  width={isFixiTech ? 1280 : 1909}
                  height={isFixiTech ? 720 : 926}
                  className="rounded-xl object-contain"
                />
              </div>
            </div>
          </ReflectiveCard>
        )}

        {/* Project-Specific Module / Gallery Views */}
        {isSchoolPro ? (
          <section aria-labelledby="schoolpro-modules-title">
            <p className="eyebrow-label">Role-Based Modules</p>
            <h2
              id="schoolpro-modules-title"
              className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
            >
              Dedicated interfaces for admins &amp; students
            </h2>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {schoolProModules.map((mod) => (
                <ReflectiveCard key={mod.title} className="flex flex-col rounded-2xl p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-tealx-soft/30 bg-tealx/15 text-tealx-soft">
                      <mod.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">{mod.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {mod.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-xl border border-hairline/20 bg-chrome/80 p-2">
                    <ZoomableImage
                      src={mod.image}
                      alt={mod.title}
                      caption={mod.description}
                      width={1915}
                      height={932}
                      className="rounded-lg object-contain"
                    />
                  </div>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {mod.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 rounded-xl border border-hairline/15 bg-surface-elevated/60 px-3 py-2 text-xs text-ink-secondary"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-tealx-soft" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </ReflectiveCard>
              ))}
            </div>
          </section>
        ) : isKia ? (
          <KiaJourneyShowcase screenshots={project.gallery} />
        ) : remainingGallery.length > 0 ? (
          <section aria-labelledby="gallery-title">
            <p className="eyebrow-label">Additional Screens</p>
            <h2
              id="gallery-title"
              className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
            >
              More views of the product
            </h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {remainingGallery.map((item) => (
                <ReflectiveCard key={item.title} className="flex flex-col rounded-2xl">
                  <div className="border-b border-hairline/15 bg-chrome/80 p-3">
                    <div className="overflow-hidden rounded-xl border border-hairline/20 bg-canvas">
                      <ZoomableImage
                        src={item.src}
                        alt={item.title}
                        caption={item.description}
                        width={isFixiTech ? 1280 : 1919}
                        height={isFixiTech ? 720 : 927}
                        className="aspect-[16/9] object-cover object-top"
                      />
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                </ReflectiveCard>
              ))}
            </div>
          </section>
        ) : null}

        {/* Next Project Navigation */}
        <div className="border-t border-hairline/15 pt-8">
          <Link href={`/projects/${nextProject.slug}`} className="group block">
            <ReflectiveCard className="flex items-center justify-between gap-4 rounded-2xl p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Next case study
                </p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-ink group-hover:text-accent-soft sm:text-3xl">
                  {nextProject.name}
                </p>
                <p className="mt-1 text-sm text-ink-secondary">{nextProject.category}</p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-hairline/25 bg-surface-elevated text-ink transition group-hover:border-accent-soft/60 group-hover:bg-accent/15 group-hover:text-accent-soft">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </ReflectiveCard>
          </Link>
        </div>
      </div>
    </main>
  );
}
