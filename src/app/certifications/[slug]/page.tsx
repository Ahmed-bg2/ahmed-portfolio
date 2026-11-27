import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Award, Calendar, ExternalLink } from "lucide-react";
import { ZoomableImage } from "@/components/ui/image-lightbox";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { certifications, getCertificationBySlug } from "@/lib/certifications";

type CertificationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return certifications.map((certification) => ({ slug: certification.slug }));
}

export async function generateMetadata({ params }: CertificationPageProps) {
  const { slug } = await params;
  const certification = getCertificationBySlug(slug);

  if (!certification) {
    return { title: "Certification not found" };
  }

  return {
    title: certification.title,
    description: certification.description,
    openGraph: {
      title: `${certification.title} | Ahmed Ben Elghali`,
      description: certification.description,
      images: [{ url: certification.certificateImage }]
    }
  };
}

export default async function CertificationPage({ params }: CertificationPageProps) {
  const { slug } = await params;
  const certification = getCertificationBySlug(slug);

  if (!certification) {
    notFound();
  }

  const index = certifications.findIndex((item) => item.slug === certification.slug);
  const nextCert = certifications[(index + 1) % certifications.length];

  return (
    <main className="pb-20 pt-24 sm:pb-28 sm:pt-28">
      <div className="section-shell space-y-10">
        <Link
          href="/#certifications"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline/20 bg-surface/80 px-4 text-sm font-medium text-ink-secondary transition hover:border-accent-soft/50 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All credentials
        </Link>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <ReflectiveCard interactive={false} className="rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow-label">Credential / 0{index + 1}</span>
              <span className="meta-pill">
                <Calendar className="h-3 w-3 text-accent-soft" aria-hidden="true" />
                Issued {certification.issued}
              </span>
              {certification.credentialId && (
                <span className="meta-pill">ID: {certification.credentialId}</span>
              )}
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
              {certification.title}
            </h1>

            <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-tealx-soft">
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              {certification.provider}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {certification.description}
            </p>

            <div className="mt-6 border-t border-hairline/15 pt-6">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-muted">
                Topics Covered
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {certification.skills.map((skill) => (
                  <span key={skill} className="meta-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {certification.credentialUrl && (
              <div className="mt-7">
                <a
                  href={certification.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Verify official credential
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </ReflectiveCard>

          <ReflectiveCard interactive={false} className="rounded-3xl">
            <div className="flex items-center justify-between border-b border-hairline/15 bg-surface px-5 py-3.5">
              <span className="font-mono text-xs text-ink-muted">Official Certificate</span>
              <span className="font-mono text-[0.7rem] text-accent-soft">
                Click image to expand
              </span>
            </div>
            <div className="bg-chrome/80 p-3 sm:p-5">
              <ZoomableImage
                src={certification.certificateImage}
                alt={`${certification.title} certificate`}
                caption={`${certification.provider} · Issued ${certification.issued}`}
                width={certification.imageWidth ?? 1650}
                height={certification.imageHeight ?? 1275}
                priority
                containerClassName={
                  (certification.imageHeight ?? 0) > (certification.imageWidth ?? 0)
                    ? "mx-auto max-w-md"
                    : ""
                }
                className="rounded-xl border border-hairline/20 object-contain"
              />
            </div>
          </ReflectiveCard>
        </div>

        <div className="border-t border-hairline/15 pt-8">
          <Link href={`/certifications/${nextCert.slug}`} className="group block">
            <ReflectiveCard className="flex items-center justify-between gap-4 rounded-2xl p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Next credential
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-ink group-hover:text-accent-soft sm:text-2xl">
                  {nextCert.title}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">{nextCert.provider}</p>
              </div>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hairline/25 bg-surface-elevated text-ink transition group-hover:border-accent-soft/60 group-hover:bg-accent/15 group-hover:text-accent-soft">
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </ReflectiveCard>
          </Link>
        </div>
      </div>
    </main>
  );
}
