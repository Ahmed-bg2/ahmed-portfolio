"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/components/ui/theme-provider";
import { navItems, profile } from "@/lib/portfolio";

export function Navbar() {
  const [activeHash, setActiveHash] = useState("#home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const hrefFor = (hash: string) => (isHome ? hash : `/${hash}`);

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.href.slice(1)), "contact"];

    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (!isHome) return;

      const offset = 160;
      let current = "#home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={[
        "pointer-events-none fixed inset-x-0 z-50 px-4 transition-all duration-300 sm:px-6",
        isScrolled ? "top-3" : "top-4 sm:top-5"
      ].join(" ")}
    >
      <div
        className={[
          "pointer-events-auto mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-full border px-2.5 pl-3 transition-all duration-300 backdrop-blur-xl sm:h-[3.75rem] sm:px-3 sm:pl-3.5",
          isScrolled
            ? "border-hairline/25 bg-surface/85 shadow-[0_18px_44px_-16px_rgba(2,12,24,0.65),inset_0_1px_0_rgba(255,255,255,0.12)]"
            : "border-hairline/18 bg-surface/65 shadow-[0_12px_32px_-16px_rgba(2,12,24,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]"
        ].join(" ")}
      >
        <Link
          href={hrefFor("#home")}
          onClick={() => setIsMobileMenuOpen(false)}
          className="group inline-flex min-h-[44px] items-center gap-2.5 text-sm font-semibold tracking-tight text-ink transition hover:text-accent-soft"
          aria-label="Ahmed Ben Elghali — Home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-tealx-soft/35 bg-surface-elevated font-display text-xs font-bold tracking-tight text-tealx-soft transition duration-200 group-hover:scale-105 group-hover:border-accent-soft/70 group-hover:text-accent-soft">
            {profile.initials}
          </span>
          <span className="font-display text-[0.92rem] font-semibold tracking-[-0.02em]">
            {profile.name}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const isActive = isHome && activeHash === item.href;
            return (
              <a
                key={item.href}
                href={hrefFor(item.href)}
                aria-current={isActive ? "location" : undefined}
                className={[
                  "relative inline-flex min-h-[38px] items-center rounded-full px-3.5 text-[0.82rem] font-medium transition",
                  isActive
                    ? "text-tealx-soft"
                    : "text-ink-secondary hover:bg-surface-elevated/60 hover:text-ink"
                ].join(" ")}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-tealx-soft/25 bg-tealx/15"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to ocean dark mode"}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-hairline/20 bg-chrome/70 px-3 font-mono text-[0.72rem] font-medium text-ink-secondary transition hover:border-tealx-soft/50 hover:text-ink"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-tealx-soft" aria-hidden="true" />
                <span>Ocean</span>
              </>
            )}
          </button>

          <a
            href={hrefFor("#contact")}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-accent-deep px-4 text-[0.82rem] font-semibold text-white shadow-warm transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to ocean dark mode"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline/20 bg-chrome/70 text-ink transition hover:border-accent-soft/50"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-accent-soft" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-tealx-soft" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-hairline/20 bg-chrome/70 text-ink transition hover:border-accent-soft/50"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto mx-auto mt-2.5 max-w-5xl overflow-hidden rounded-3xl border border-hairline/25 bg-surface/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="grid gap-1">
              {navItems.map((item) => {
                const isActive = isHome && activeHash === item.href;
                return (
                  <a
                    key={item.href}
                    href={hrefFor(item.href)}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={[
                      "flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-sm font-medium transition",
                      isActive
                        ? "border border-tealx-soft/30 bg-tealx/15 text-tealx-soft"
                        : "text-ink-secondary hover:bg-surface-elevated/60 hover:text-ink"
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <a
                href={hrefFor("#contact")}
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary mt-2 w-full"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
