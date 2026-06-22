import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/site";
import {
  TESTIMONIALS,
  SITES_DELIVERED,
  YEARS_EXPERIENCE,
} from "@/data/offer";

/**
 * Social proof (P1). Renders real testimonials from data/offer.ts as soon as any
 * exist; until then it shows an honest "you'll be among my first clients" state —
 * never fabricated testimonials or statistics. Counters appear only if real.
 */
export function SocialProof() {
  const hasTestimonials = TESTIMONIALS.length > 0;
  const counters = [
    SITES_DELIVERED != null
      ? { value: SITES_DELIVERED, label: "sites livrés" }
      : null,
    YEARS_EXPERIENCE != null
      ? { value: YEARS_EXPERIENCE, label: "ans d'expérience en dev" }
      : null,
  ].filter((c): c is { value: number; label: string } => c != null);

  return (
    <section id="references" className="section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Preuve sociale</span>
          <h2 className="section-title mt-5">Ce que mes clients en disent</h2>
        </Reveal>

        {hasTestimonials ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={`${t.name}-${i}`} delay={i * 0.08} className="flex">
                <Card glass className="w-full">
                  <p className="text-[1rem] leading-relaxed text-[var(--ink)]/90">
                    « {t.quote} »
                  </p>
                  {t.metric && (
                    <p className="mt-4 font-[family-name:var(--font-mono)] text-sm font-bold text-[var(--accent)]">
                      {t.metric}
                    </p>
                  )}
                  <div className="mt-auto pt-6">
                    <p className="font-semibold text-[var(--ink)]">{t.name}</p>
                    <p className="text-[0.85rem] text-[var(--muted)]">
                      {t.business} · {t.sector}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.05}>
            <Card
              glass
              className="mx-auto mt-12 max-w-2xl items-center text-center"
            >
              <span className="font-[family-name:var(--font-mono)] text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Phase de lancement
              </span>
              <h3 className="mt-3 text-[1.6rem]">
                Vous serez parmi mes premiers clients
              </h3>
              <p className="mt-4 max-w-[55ch] text-[0.97rem] leading-relaxed text-[var(--muted-dark)]">
                Je démarre une nouvelle phase de mon activité freelance. Les 3
                premiers clients bénéficient d&apos;un tarif de lancement et
                d&apos;un accompagnement renforcé.
              </p>
              <div className="mt-7">
                <Button href={WHATSAPP_URL} size="md">
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  Réserver ma place
                </Button>
              </div>
            </Card>
          </Reveal>
        )}

        {counters.length > 0 && (
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap justify-center gap-10">
              {counters.map((c) => (
                <div key={c.label} className="text-center">
                  <p className="tnum font-[family-name:var(--font-mono)] text-[2.2rem] font-bold text-[var(--ink)]">
                    {c.value}
                  </p>
                  <p className="text-[0.85rem] text-[var(--muted)]">{c.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
