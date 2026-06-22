"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/Button";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/site";

const WebGLShader = dynamic(
  () => import("@/components/ui/web-gl-shader").then((m) => m.WebGLShader),
  { ssr: false }
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate flex min-h-[92vh] items-center justify-center px-6 pt-24"
    >
      {/* Fixed shader background — stays still in the viewport for the whole
          page; transparent sections scroll over it and let it show through. */}
      <div className="fixed inset-0 z-0" aria-hidden>
        <WebGLShader className="intro-shader absolute inset-0 h-full w-full" />
      </div>

      {/* Framed, centered content (transparent frame — shader shows through) */}
      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <div className="relative border border-[#27272a] p-2">
          <main className="intro-fade relative overflow-hidden border border-[#27272a] px-6 py-14 text-center sm:py-16">
            <h1
              className="intro-rise mx-auto max-w-[18ch] text-balance text-[clamp(2.2rem,6.5vw,4.4rem)] font-bold leading-[1.05] tracking-tighter text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.6)]"
              style={{ animationDelay: "0.12s" }}
            >
              Un site web pro pour votre entreprise, sans le tarif d&apos;une agence.
            </h1>

            <p
              className="intro-rise mx-auto mt-5 max-w-2xl px-2 text-sm leading-relaxed text-white/70 [text-shadow:0_1px_16px_rgba(0,0,0,0.7)] md:text-base"
              style={{ animationDelay: "0.24s" }}
            >
              Je conçois, développe et héberge des sites rapides et modernes pour
              les commerces, cabinets et sociétés de Casablanca — la qualité
              d&apos;une agence, par un seul interlocuteur, à un prix juste.
            </p>

            <p
              className="intro-rise mx-auto mt-4 max-w-xl px-2 text-xs leading-relaxed text-white/55 [text-shadow:0_1px_16px_rgba(0,0,0,0.7)] md:text-sm"
              style={{ animationDelay: "0.34s" }}
            >
              Vous n&apos;avez rien à configurer, rien à héberger, rien à maintenir
              techniquement. Je m&apos;occupe de tout — vous gérez votre business,
              pas votre site.
            </p>

            <div
              className="intro-rise my-8 flex items-center justify-center gap-2"
              style={{ animationDelay: "0.46s" }}
            >
              <span className="relative flex h-3 w-3 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              <p className="text-xs font-medium text-green-500">
                Disponible pour de nouveaux projets
              </p>
            </div>

            <div
              className="intro-rise flex flex-wrap items-center justify-center gap-4"
              style={{ animationDelay: "0.58s" }}
            >
              <LiquidButton
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                size="xl"
                className="rounded-full border border-white/15 text-white"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Parlons de votre projet
              </LiquidButton>
              <Button href="#offres" variant="ghost" size="lg" external={false}>
                Voir les offres
              </Button>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
