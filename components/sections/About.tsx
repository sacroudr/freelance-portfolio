import Image from "next/image";
import { Tag } from "@/components/ui/Tag";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/site";

const STACK = ["Next.js", "TypeScript", "Tailwind", "PostgreSQL", "SEO", "Casablanca"];

export function About() {
  return (
    <section id="apropos" className="section">
      <div className="container">
        <div className="grid items-center gap-12 md:grid-cols-[320px_1fr] md:gap-16">
          <Reveal className="mx-auto w-full max-w-[320px]">
            <Image
              src="/riad-photo.png"
              alt="Riad — développeur web freelance à Casablanca"
              width={896}
              height={1152}
              sizes="(max-width: 768px) 320px, 320px"
              className="w-full rounded-[var(--radius)] object-cover"
              style={{ aspectRatio: "3 / 4" }}
            />
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow">Qui suis-je</span>
              <h2 className="section-title mt-5 max-w-[20ch]">
                Un développeur web basé à Casablanca, pas une agence anonyme.
              </h2>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="lead mt-6">
                Je m&apos;appelle Riad. Je conçois et développe des sites web pour
                les commerces, cabinets et sociétés de Casablanca — avec la même
                qualité technique qu&apos;une grande agence, mais un seul
                interlocuteur, joignable sur WhatsApp, qui connaît votre projet de A
                à Z.
              </p>
              <p className="mt-5 max-w-[65ch] text-[0.97rem] leading-relaxed text-[var(--muted)]">
                J&apos;ai choisi de travailler en freelance pour une raison simple :
                vous méritez quelqu&apos;un qui s&apos;implique dans votre projet, pas
                un commercial qui vous vend un site et passe au suivant. Chaque site
                que je livre, je le signe — et je reste disponible longtemps après la
                mise en ligne.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {STACK.map((tag) => (
                  <Tag key={tag} mono>
                    {tag}
                  </Tag>
                ))}
              </div>

              <div className="mt-9">
                <Button href={WHATSAPP_URL} size="md">
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                  Me contacter sur WhatsApp
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
