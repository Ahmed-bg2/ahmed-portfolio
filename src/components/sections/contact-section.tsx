"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send
} from "lucide-react";
import { motion } from "framer-motion";
import { ReflectiveCard } from "@/components/ui/reflective-card";
import { Section } from "@/components/ui/section";
import { inquiryTopics, profile } from "@/lib/portfolio";
import type { InquiryTopic } from "@/lib/portfolio";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [topic, setTopic] = useState<InquiryTopic>(inquiryTopics[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorBanner, setErrorBanner] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedTopic = params.get("topic");
    if (requestedTopic && inquiryTopics.includes(requestedTopic as InquiryTopic)) {
      setTopic(requestedTopic as InquiryTopic);
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = profile.emailHref;
    }
  };

  const validateClient = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please include at least 10 characters about your inquiry.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorBanner("");

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          company: company.trim(),
          message: message.trim(),
          website
        })
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setErrorBanner(data.error || "Could not send your message. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
      setWebsite("");
    } catch {
      setErrorBanner("Network error while sending. You can also reach me directly by email.");
      setStatus("error");
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="06 / Contact"
      title="Let's build something useful."
      description="Reach out for AI / Data or Full-Stack internships, product collaborations, or a FixiTechPRO walkthrough."
      tinted
    >
      <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
        <div className="space-y-4">
          <ReflectiveCard interactive={false} className="rounded-2xl p-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-tealx-soft/35 bg-tealx/15 px-3 py-1 font-mono text-[0.7rem] font-medium text-tealx-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-tealx-soft" />
              {profile.availability}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Prefer direct email? Copy my address in one click or send a message using the form —
              every submission goes straight to my inbox.
            </p>

            <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-hairline/20 bg-chrome/80 p-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent-soft/30 bg-accent/15 text-accent-soft">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <a
                  href={profile.emailHref}
                  className="truncate text-sm font-medium text-ink transition hover:text-accent-soft"
                >
                  {profile.emailAddress}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-hairline/25 bg-surface px-3 font-mono text-xs text-ink transition hover:border-accent-soft/55 hover:text-accent-soft"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-tealx-soft" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 font-mono text-xs text-ink-muted">
              <Clock className="h-3.5 w-3.5 text-tealx-soft" aria-hidden="true" />
              Typical response within 24 hours
            </div>
          </ReflectiveCard>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="group block">
              <ReflectiveCard className="flex items-center justify-between gap-3 rounded-2xl p-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-hairline/20 bg-surface-elevated text-ink">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                      GitHub
                    </p>
                    <p className="truncate text-sm font-medium text-ink">github.com/Ahmed-bg2</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:text-accent-soft"
                  aria-hidden="true"
                />
              </ReflectiveCard>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <ReflectiveCard className="flex items-center justify-between gap-3 rounded-2xl p-4">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-tealx-soft/30 bg-tealx/15 text-tealx-soft">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-medium text-ink">{profile.name}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:text-accent-soft"
                  aria-hidden="true"
                />
              </ReflectiveCard>
            </a>

            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="group block">
                <ReflectiveCard className="flex items-center justify-between gap-3 rounded-2xl p-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent-soft/30 bg-accent/15 text-accent-soft">
                      <Download className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-muted">
                        Resume
                      </p>
                      <p className="truncate text-sm font-medium text-ink">Download CV (PDF)</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:text-accent-soft"
                    aria-hidden="true"
                  />
                </ReflectiveCard>
              </a>
            )}
          </div>
        </div>

        <ReflectiveCard interactive={false} className="rounded-3xl p-6 sm:p-8">
          {status === "success" ? (
            <div className="flex min-h-[24rem] flex-col items-center justify-center text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-tealx-soft/35 bg-tealx/15 text-tealx-soft">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Message sent</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-secondary">
                Thanks for reaching out! Your message has been delivered to my inbox, and I&apos;ll
                get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="btn-secondary mt-6"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <fieldset>
                <legend className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-muted">
                  What&apos;s this regarding?
                </legend>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {inquiryTopics.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        aria-pressed={active}
                        className={[
                          "relative min-h-[40px] rounded-full border px-3.5 text-xs font-semibold transition",
                          active
                            ? "border-transparent text-white"
                            : "border-hairline/20 bg-surface-elevated/55 text-ink-secondary hover:border-tealx-soft/50 hover:text-ink"
                        ].join(" ")}
                      >
                        {active && (
                          <motion.span
                            layoutId="contact-topic-pill"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-accent-deep shadow-warm"
                          />
                        )}
                        <span className="relative z-10">{item}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-ink-secondary"
                  >
                    Name <span className="text-accent-soft">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="mt-1.5 h-12 w-full rounded-xl border border-hairline/20 bg-chrome/80 px-4 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-soft focus:bg-chrome focus:ring-2 focus:ring-accent/20"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-ink-secondary"
                  >
                    Email <span className="text-accent-soft">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: "" }));
                    }}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="mt-1.5 h-12 w-full rounded-xl border border-hairline/20 bg-chrome/80 px-4 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-soft focus:bg-chrome focus:ring-2 focus:ring-accent/20"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Company / Organization{" "}
                  <span className="font-normal text-ink-muted">(optional)</span>
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Team, startup, or company name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-hairline/20 bg-chrome/80 px-4 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-soft focus:bg-chrome focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-ink-secondary"
                  >
                    Message <span className="text-accent-soft">*</span>
                  </label>
                  <span className="font-mono text-[0.68rem] text-ink-muted">
                    {message.length}/3000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={3000}
                  placeholder="Tell me about the role, project scope, or what you'd like to discuss..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: "" }));
                  }}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="mt-1.5 w-full resize-y rounded-xl border border-hairline/20 bg-chrome/80 px-4 py-3 text-sm text-ink outline-none transition placeholder:text-ink-muted focus:border-accent-soft focus:bg-chrome focus:ring-2 focus:ring-accent/20"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-500">{fieldErrors.message}</p>
                )}
              </div>

              {errorBanner && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/15 p-3.5 text-xs leading-relaxed text-ink"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p>{errorBanner}</p>
                    <a
                      href={profile.emailHref}
                      className="mt-1 inline-block font-semibold text-accent-soft underline underline-offset-2"
                    >
                      Open direct email instead →
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-primary disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <span className="font-mono text-[0.7rem] text-ink-muted">
                  Delivered directly via Resend
                </span>
              </div>
            </form>
          )}
        </ReflectiveCard>
      </div>
    </Section>
  );
}
