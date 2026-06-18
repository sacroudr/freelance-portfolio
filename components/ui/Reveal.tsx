"use client";

import { createElement, type ReactNode } from "react";
import { useScrollReveal } from "@/lib/useScrollReveal";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "span" | "p";
};

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  return createElement(as, { ref, className }, children);
}
