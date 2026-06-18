import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "./gsap";

/**
 * Subtle fade-up reveal driven by ScrollTrigger.
 * Reduced-motion users get the final state immediately (no animation).
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  delay = 0
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // transform + opacity only (GPU-friendly; avoids animating `filter`)
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return ref;
}
