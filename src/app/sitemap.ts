import type { MetadataRoute } from "next";
import { certifications } from "@/lib/certifications";
import { projects } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ahmed-portfolio-eta-ten.vercel.app";
  const now = new Date();

  return [
    {
      url: siteUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1
    },
    ...projects.map((project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    ...certifications.map((cert) => ({
      url: `${siteUrl}/certifications/${cert.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6
    }))
  ];
}
