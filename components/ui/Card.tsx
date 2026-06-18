"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

type CardProps = {
  children: ReactNode;
  /** Highlighted card — accent border + ring + glow. */
  featured?: boolean;
  /** Frosted glassmorphism surface (lets the shader blur through). */
  glass?: boolean;
  className?: string;
};

export function Card({
  children,
  featured = false,
  glass = false,
  className = "",
}: CardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onEnter = () => {
    if (prefersReducedMotion() || !ref.current) return;
    gsap.to(ref.current, { y: -6, duration: 0.35, ease: "power2.out" });
  };
  const onLeave = () => {
    if (prefersReducedMotion() || !ref.current) return;
    gsap.to(ref.current, { y: 0, duration: 0.35, ease: "power2.out" });
  };

  const base =
    "relative flex flex-col rounded-[var(--radius)] border p-7 will-change-transform transition-[box-shadow,border-color] duration-300 sm:p-8";

  let surface: string;
  if (glass) {
    // Frosted glass — keeps body text-shadow (no .card-surface) for legibility.
    surface = featured
      ? "border-[var(--accent)]/45 bg-[var(--accent)]/10 backdrop-blur-2xl ring-1 ring-[var(--accent)]/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_44px_rgba(0,0,0,0.5)] hover:border-[var(--accent)]/75 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_20px_56px_rgba(0,0,0,0.6),0_0_44px_-12px_rgba(124,140,255,0.65)]"
      : "border-white/15 bg-white/[0.07] backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_44px_rgba(0,0,0,0.5)] hover:border-white/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_56px_rgba(0,0,0,0.6)]";
  } else {
    surface = featured
      ? "card-surface border-[var(--accent)]/45 bg-[var(--surface-2)] ring-1 ring-[var(--accent)]/25 hover:border-[var(--accent)]/70 hover:shadow-[0_18px_50px_-20px_rgba(0,0,0,0.7),0_0_40px_-16px_rgba(124,140,255,0.5)]"
      : "card-surface border-[var(--line)] bg-[var(--white)] hover:border-[var(--accent)]/40 hover:shadow-[0_18px_50px_-20px_rgba(0,0,0,0.7)]";
  }

  return (
    <div
      ref={ref}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={[base, surface, className].join(" ")}
    >
      {children}
    </div>
  );
}
