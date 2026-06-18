"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { NAV_LINKS, WHATSAPP_URL } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "intro-fade sticky top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-b border-[var(--line)] bg-[var(--paper)]/70 backdrop-blur-[20px] [backdrop-filter:blur(20px)_saturate(180%)]"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div className="container flex h-[64px] items-center justify-between">
        <a
          href="#top"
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

        <Button href={WHATSAPP_URL} size="sm">
          <WhatsAppIcon className="h-[18px] w-[18px]" />
          Devis gratuit
        </Button>
      </div>
    </header>
  );
}
