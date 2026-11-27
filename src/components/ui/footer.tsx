import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { navItems, profile } from "@/lib/portfolio";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-hairline/15 bg-chrome/90">
      <div className="section-shell py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/#home"
              className="inline-flex min-h-[44px] items-center gap-3 text-sm font-semibold text-ink transition hover:text-accent-soft"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-tealx-soft/35 bg-surface-elevated font-display text-xs font-bold text-tealx-soft">
                {profile.initials}
              </span>
              <span className="font-display text-base font-semibold tracking-[-0.02em]">
                {profile.name}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Full-Stack Developer, AI &amp; Data Engineering student, and Co-founder of FixiTechPRO.
            </p>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-1">
              {[...navItems, { label: "Contact", href: "#contact" }].map((item) => (
                <Link
                  key={item.href}
                  href={`/${item.href}`}
                  className="inline-flex min-h-[44px] items-center rounded-full px-3 text-sm text-ink-secondary transition hover:bg-surface-elevated/70 hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="btn-ghost-icon"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="btn-ghost-icon"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.emailHref}
                aria-label="Email"
                className="btn-ghost-icon"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-hairline/15 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>Built in {profile.location}</span>
          </div>
          <Link
            href="/#home"
            className="inline-flex min-h-[44px] w-fit items-center gap-1.5 font-mono text-xs text-ink-secondary transition hover:text-accent-soft"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
