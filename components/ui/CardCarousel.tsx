"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/**
 * Responsive card container:
 *  - mobile  → horizontal scroll-snap carousel (native touch swipe) + dots
 *  - desktop → the normal CSS grid (gridClass controls columns)
 *
 * Children keep their own markup/classes; the carousel item sizing/snap classes
 * are injected automatically, so callers just swap their grid <div> for this.
 */

// Injected onto each child so it behaves as a snap item on mobile and a normal
// grid cell on desktop. `flex` lets a full-width <Card> child fill the item.
const ITEM_CLASS =
  "flex shrink-0 basis-[85%] snap-start sm:basis-[58%] md:basis-auto md:shrink";

export function CardCarousel({
  children,
  className,
  gridClass = "md:grid-cols-3",
  label = "Cartes",
}: {
  children: ReactNode;
  className?: string;
  gridClass?: string;
  label?: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = Children.count(children);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cards = Array.from(el.children) as HTMLElement[];
        if (!cards.length) return;
        const center = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        cards.forEach((c, i) => {
          const cc = c.offsetLeft + c.offsetWidth / 2;
          const d = Math.abs(cc - center);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setActive(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.children[i] as HTMLElement | undefined;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 24,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <div className={className}>
      <div
        ref={scroller}
        role="region"
        aria-label={label}
        tabIndex={0}
        className={cn(
          // mobile carousel
          "-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-6 px-6 py-2",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          // desktop grid
          "md:mx-0 md:grid md:gap-6 md:overflow-visible md:scroll-px-0 md:px-0 md:py-0 md:snap-none",
          gridClass
        )}
      >
        {Children.map(children, (child) =>
          isValidElement(child)
            ? cloneElement(child as ReactElement<{ className?: string }>, {
                className: cn(
                  ITEM_CLASS,
                  (child.props as { className?: string }).className
                ),
              })
            : child
        )}
      </div>

      {/* Dots — mobile only */}
      {count > 1 && (
        <div
          className="mt-3 flex justify-center gap-1 md:hidden"
          aria-label="Navigation du carrousel"
        >
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Aller à la carte ${i + 1}`}
              aria-current={active === i}
              onClick={() => goTo(i)}
              className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full outline-none transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--black)]"
            >
              <span
                aria-hidden
                className={cn(
                  "h-2 rounded-full transition-all duration-300 motion-reduce:transition-none",
                  active === i
                    ? "w-6 bg-[var(--accent)]"
                    : "w-2 bg-[var(--line-strong)]"
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
