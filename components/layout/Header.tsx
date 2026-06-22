"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape or when growing to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  const opaque = scrolled || menuOpen;

  return (
    <header
      className={[
        "intro-fade sticky top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300",
        opaque
          ? "border-b border-[var(--line)] bg-[var(--paper)]/70 backdrop-blur-[20px] [backdrop-filter:blur(20px)_saturate(180%)]"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div className="container flex h-[64px] items-center justify-between">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-[family-name:var(--font-display)] text-[1.2rem] font-semibold tracking-[-0.02em]"
        >
          Riad
        </a>

        <nav className="hidden items-center gap-8 text-[0.92rem] md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[var(--muted)] transition-colors duration-150 hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href={WHATSAPP_URL} size="sm">
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Devis gratuit
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-strong)] text-[var(--ink)] transition-colors hover:border-[var(--accent)] md:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <nav
        id="mobile-nav"
        className={[
          "overflow-hidden border-[var(--line)] transition-[max-height,opacity] duration-300 md:hidden",
          menuOpen
            ? "max-h-[80vh] border-t opacity-100"
            : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <div className="container flex flex-col py-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[var(--line)] py-3.5 text-[0.98rem] text-[var(--muted)] transition-colors hover:text-[var(--ink)] last:border-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
