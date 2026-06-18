"use client";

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
    desc: "Garantie de 30 jours sur les corrections, puis maintenance continue.",
  },
];

export function Process() {
  return (
    <section id="process" className="section relative overflow-hidden">
      <div className="container relative z-20">
        <Reveal>
          <span className="eyebrow">La méthode</span>
          <h2 className="section-title mt-5 max-w-[24ch]">
            Du premier contact à la mise en ligne, sans mauvaise surprise
          </h2>
        </Reveal>
      </div>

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
    </section>
  );
}
