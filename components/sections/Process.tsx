"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { RadialScrollGallery } from "@/components/ui/portfolio-and-image-gallery";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Contact & découverte",
    desc: "Un échange de 30 min, gratuit et sans engagement, pour comprendre votre besoin.",
  },
  {
    title: "Devis & cadrage",
    desc: "Un devis clair sous 48h : prix fixe, périmètre défini, planning.",
  },
  {
    title: "Design validé",
    desc: "Maquettes desktop + mobile, deux tours de retours, validées avant de coder.",
  },
  {
    title: "Développement",
    desc: "Un point régulier, une version de test accessible en ligne à chaque étape.",
  },
  {
    title: "Tests & recette",
    desc: "Vérification sur mobile et navigateurs, performance, formulaires.",
  },
  {
    title: "Mise en ligne",
    desc: "Domaine, SSL, mise en production et formation rapide à la gestion.",
  },
  {
    title: "Suivi",
    desc: "Garantie incluse après la livraison, puis maintenance continue pour faire vivre votre site dans la durée.",
  },
];

// Mobile fallback: the radial wheel relies on hover (no active state on touch)
// and a scroll-pin that reserves ~2500px of empty scroll — unfit for phones.
// Render a plain, readable vertical timeline instead.
function StepsListMobile() {
  return (
    <ol className="mt-10 flex flex-col gap-4">
      {STEPS.map((item, index) => (
        <Reveal as="li" key={index} delay={Math.min(index * 0.04, 0.2)}>
          <div className="card-surface rounded-2xl border border-[var(--line)] bg-[var(--white)] p-5">
            <span className="font-mono text-[0.62rem] font-bold uppercase tracking-wider text-[var(--accent)]">
              Étape {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-base font-bold leading-snug text-[var(--ink)]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[0.85rem] leading-relaxed text-[var(--muted)]">
              {item.desc}
            </p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export function Process() {
  // Render the heavy radial wheel only on desktop (≥768px). On mobile we render
  // the static list instead — and never mount the wheel, so its scroll-pin/space
  // is never created. SSR renders the mobile list (isDesktop=false), so no flash
  // of the wheel on phones and no hydration mismatch.
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section id="process" className="section relative overflow-hidden">
      <div className="container relative z-20">
        <Reveal>
          <span className="eyebrow">La méthode</span>
          <h2 className="section-title mt-5 max-w-[24ch]">
            Du premier contact à la mise en ligne, sans mauvaise surprise
          </h2>
        </Reveal>

        {!isDesktop && <StepsListMobile />}
      </div>

      {isDesktop && (
      <div className="w-full mt-10 md:mt-20">
        <RadialScrollGallery
          className="!min-h-[650px]"
          baseRadius={420}
          mobileRadius={240}
          scrollDuration={2500}
          visiblePercentage={45}
        >
          {(hoveredIndex) =>
            STEPS.map((item, index) => {
              const isActive = hoveredIndex === index;
              return (
                <div
                  key={index}
                  className={cn(
                    "w-[200px] h-[280px] sm:w-[240px] sm:h-[320px] rounded-2xl border p-6 flex flex-col justify-between transition-all duration-500 card-surface select-none will-change-transform",
                    isActive 
                      ? "bg-[var(--surface-2)] border-[var(--accent)] shadow-[0_0_40px_-10px_rgba(124,140,255,0.3)] scale-100 opacity-100 blur-0" 
                      : "bg-[var(--white)] border-[var(--line)] opacity-40 scale-90 grayscale blur-[1px]"
                  )}
                >
                  <div className="flex justify-between items-center">
                    <span className={cn(
                      "font-mono text-xs font-bold px-2 py-1 rounded bg-white/5 tracking-wider",
                      isActive ? "text-[var(--accent)]" : "text-[var(--muted)]"
                    )}>
                      ÉTAPE {String(index + 1).padStart(2, "0")}
                    </span>
                    {isActive && (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)]/10">
                        <svg className="w-3 h-3 text-[var(--accent)] animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2 mt-auto">
                    <h3 className={cn(
                      "text-base sm:text-lg font-bold tracking-tight leading-snug",
                      isActive ? "text-[var(--ink)]" : "text-[var(--muted-dark)]"
                    )}>
                      {item.title}
                    </h3>
                    <p className={cn(
                      "text-[0.78rem] sm:text-[0.82rem] leading-relaxed",
                      isActive ? "text-[var(--muted-dark)]" : "text-[var(--muted)]"
                    )}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })
          }
        </RadialScrollGallery>
      </div>
      )}

      {/* Zero-effort reinforcement (P6) */}
      <div className="container relative z-20">
        <Reveal>
          <p className="mx-auto mt-6 max-w-[60ch] text-center text-[0.95rem] leading-relaxed text-[var(--muted-dark)] md:mt-10">
            À aucun moment vous n&apos;avez besoin de comprendre le code,
            l&apos;hébergement ou la technique. C&apos;est mon travail, pas le
            vôtre.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
