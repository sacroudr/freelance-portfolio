import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WHATSAPP_URL, EMAIL, PHONE_DISPLAY, CITY } from "@/lib/site";

export function CtaFinal() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[calc(var(--radius)+8px)] border border-[var(--line-strong)] bg-[var(--surface-2)] px-6 py-16 text-center sm:px-10 sm:py-24">
            {/* accent glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-1/2 left-1/2 h-[120%] w-[80%] -translate-x-1/2 rounded-full opacity-40 blur-[90px]"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(124,140,255,0.55), transparent)",
              }}
            />
            <div className="relative">
              <h2 className="mx-auto max-w-[18ch] text-[clamp(2rem,4.5vw,3.2rem)]">
                Discutons de votre projet
              </h2>
              <p className="mx-auto mt-5 max-w-[54ch] text-[1.05rem] leading-relaxed text-[var(--muted)]">
                Le premier appel est gratuit et sans engagement. Dites-moi ce que
                vous voulez, je vous réponds avec un devis clair sous 48h.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Button href={WHATSAPP_URL} size="lg">
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  Écrire sur WhatsApp
                </Button>
                <Button href={`mailto:${EMAIL}`} variant="ghost" size="lg">
                  Envoyer un e-mail
                </Button>
              </div>

              <p className="mt-8 font-[family-name:var(--font-mono)] text-[0.78rem] tracking-[0.04em] text-[var(--muted)]">
                {PHONE_DISPLAY} · {CITY}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
