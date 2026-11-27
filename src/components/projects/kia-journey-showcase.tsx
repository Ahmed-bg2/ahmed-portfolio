"use client";

import {
  Building2,
  CalendarCheck,
  FileScan,
  LayoutDashboard,
  MonitorCog,
  PhoneCall,
  ShieldCheck,
  UploadCloud,
  UserRound
} from "lucide-react";
import { ZoomableImage } from "@/components/ui/image-lightbox";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import type { ProjectGalleryItem } from "@/lib/portfolio";

const workflowSteps = [
  {
    code: "01",
    title: "Agency Selection",
    description: "Customers choose their nearest KIA Tunisia service center.",
    icon: Building2
  },
  {
    code: "02",
    title: "OCR Upload",
    description: "Carte Grise and CIN documents are uploaded for Tesseract extraction.",
    icon: UploadCloud
  },
  {
    code: "03",
    title: "SMS OTP Check",
    description: "Twilio SMS verification validates phone ownership before booking.",
    icon: ShieldCheck
  },
  {
    code: "04",
    title: "Client Portal",
    description: "Drivers confirm details and follow their appointment status.",
    icon: UserRound
  },
  {
    code: "05",
    title: "Front Office",
    description: "Reception teams manage today's arrivals with fast filters.",
    icon: PhoneCall
  },
  {
    code: "06",
    title: "Back Office",
    description: "Administrators control slots, agencies, and service operations.",
    icon: MonitorCog
  }
];

const capabilities = [
  {
    title: "OCR Extraction",
    description: "Automated pytesseract + Pillow pipeline extracts vehicle & owner data.",
    icon: FileScan
  },
  {
    title: "Twilio OTP Security",
    description: "SMS verification codes eliminate unverified bookings and reduce no-shows.",
    icon: CalendarCheck
  },
  {
    title: "Client Tracking",
    description: "Guided self-service booking path with clear confirmation states.",
    icon: UserRound
  },
  {
    title: "Role Dashboards",
    description: "Dedicated Front-Office reception and Back-Office admin interfaces.",
    icon: LayoutDashboard
  }
];

export function KiaJourneyShowcase({ screenshots }: { screenshots: ProjectGalleryItem[] }) {
  return (
    <div className="space-y-12">
      <section id="kia-workflow" aria-labelledby="kia-workflow-title">
        <p className="eyebrow-label">Workflow Overview</p>
        <h2
          id="kia-workflow-title"
          className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
        >
          End-to-end maintenance journey
        </h2>

        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {workflowSteps.map((step) => (
            <li key={step.code}>
              <ReflectiveCard className="flex h-full flex-col justify-between rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-tealx-soft/30 bg-tealx/15 text-tealx-soft">
                    <step.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{step.code}</span>
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </ReflectiveCard>
            </li>
          ))}
        </ol>
      </section>

      <section id="kia-features" aria-labelledby="kia-features-title">
        <p className="eyebrow-label">Core Capabilities</p>
        <h2
          id="kia-features-title"
          className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
        >
          Key platform modules
        </h2>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((cap) => (
            <ReflectiveCard key={cap.title} className="rounded-2xl p-5">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-accent-soft/30 bg-accent/15 text-accent-soft">
                <cap.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-ink">{cap.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {cap.description}
              </p>
            </ReflectiveCard>
          ))}
        </div>
      </section>

      <section aria-labelledby="kia-screens-title">
        <p className="eyebrow-label">Product Screens</p>
        <h2
          id="kia-screens-title"
          className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl"
        >
          Click any screen to inspect
        </h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {screenshots.map((item) => (
            <ReflectiveCard key={item.title} className="flex flex-col rounded-2xl">
              <div className="border-b border-hairline/15 bg-chrome/80 p-3">
                {item.frame === "confirmation" && item.secondarySrc ? (
                  <div className="grid gap-3 rounded-xl border border-hairline/20 bg-canvas p-3 sm:grid-cols-2 sm:items-center">
                    <ZoomableImage
                      src={item.src}
                      alt={`${item.title} — App screen`}
                      caption={item.description}
                      width={720}
                      height={960}
                      className="max-h-72 rounded-lg object-contain"
                    />
                    <ZoomableImage
                      src={item.secondarySrc}
                      alt={`${item.title} — Twilio SMS`}
                      caption="Real Twilio SMS confirmation delivered to client"
                      width={562}
                      height={252}
                      className="rounded-lg object-contain"
                    />
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-hairline/20 bg-canvas">
                    <ZoomableImage
                      src={item.src}
                      alt={item.title}
                      caption={item.description}
                      width={1906}
                      height={966}
                      className="aspect-[16/10] object-cover object-top"
                    />
                  </div>
                )}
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
    </div>
  );
}
