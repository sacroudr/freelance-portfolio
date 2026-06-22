import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CardCarousel } from "@/components/ui/CardCarousel";

type Plan = {
  name: string;
  pitch: string;
  price: string;
  equiv: string;
  features: string[];
  sell: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Sérénité",
    pitch: "Pour dormir tranquille sans penser à votre site.",
    price: "500",
    equiv: "soit moins de 17 DH par jour",
    features: [
      "Hébergement + certificat SSL",
      "Sauvegardes automatiques quotidiennes",
      "Surveillance sécurité 24h/24",
      "Corrections de bugs critiques sous 24h",
      "Mises à jour techniques",
    ],
    sell: "Si quelque chose casse, je le règle avant même que vous le remarquiez.",
  },
  {
    name: "Croissance",
    pitch: "Pour que votre site travaille activement pour vous chaque mois.",
    price: "900",
    equiv: "2h de modifs = déjà 500-700 DH au tarif horaire",
    features: [
      "Tout le pack Sérénité inclus",
      "2h de modifications par mois (textes, photos, prix, pages)",
      "Rapport mensuel : visites, trafic Google, demandes reçues",
      "Fiche Google Business mise à jour chaque mois",
      "Support WhatsApp prioritaire sous 4h",
    ],
    sell: "Vous voyez chaque mois ce que votre site rapporte. Vous ne payez pas dans le vide.",
    featured: true,
  },
  {
    name: "Partenaire",
    pitch: "Pour le client dont le site est un vrai canal de business.",
    price: "1 500",
    equiv: "idéal pour le Pack Pro avec back-office actif",
    features: [
      "Tout le pack Croissance inclus",
      "5h de modifications par mois",
      "Rapport avancé : conversions, mots-clés, analyse concurrents",
      "1 optimisation SEO ciblée par mois",
      "Réponse aux avis Google",
      "Support WhatsApp le jour même",
    ],
    sell: "Votre site rapporte — il mérite d'être suivi comme un vrai employé.",
  },
];

const HOURLY_DETAILS = [
  { k: "Engagement", v: "Minimum 1 heure par intervention" },
  { k: "Délai", v: "Réponse sous 48 à 72h ouvrées" },
  { k: "Facturation", v: "À la fin de chaque intervention, sur bon de commande" },
  {
    k: "Idéal pour",
    v: "Petites modifications ponctuelles, ajout de contenu, corrections isolées",
  },
];

function PlanContent({ plan }: { plan: Plan }) {
  return (
    <>
      <h3 className="text-[1.25rem]">{plan.name}</h3>
      <p className="mt-1.5 min-h-[3em] text-[0.88rem] leading-snug text-[var(--muted)]">
        {plan.pitch}
      </p>

      <p className="tnum mt-5 font-[family-name:var(--font-mono)] text-[1.9rem] font-bold leading-none">
        {plan.price}{" "}
        <span className="text-[0.8rem] font-normal text-[var(--muted)]">
          DH / mois
        </span>
      </p>
      <span className="mt-3 inline-block rounded-md bg-[var(--accent)]/8 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[0.72rem] text-[var(--accent)]">
        {plan.equiv}
      </span>

      <ul className="mt-6 flex flex-col gap-2.5 text-[0.9rem] leading-snug">
        {plan.features.map((f, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="text-[var(--muted)]" aria-hidden>
              —
            </span>
            <span className="text-[var(--ink)]/85">{f}</span>
          </li>
        ))}
      </ul>

      <p className="mt-auto border-t border-[var(--line)] pt-4 text-[0.87rem] italic leading-snug text-[var(--accent)]">
        {plan.sell}
      </p>
    </>
  );
}

export function Plans() {
  return (
    <section id="abonnement" className="section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Après la livraison</span>
          <h2 className="section-title mt-5 max-w-[22ch]">
            Un forfait mensuel pour que votre site continue à travailler pour vous
          </h2>
          <p className="lead mt-5">
            Le forfait est optionnel — mais sans suivi, un site se dégrade, se fait
            pirater ou devient invisible sur Google. Choisissez le niveau
            d&apos;accompagnement qui correspond à votre ambition.
          </p>
        </Reveal>

        <Reveal>
          <p className="mt-14 font-[family-name:var(--font-display)] text-[1.15rem] font-semibold">
            Forfait mensuel
          </p>
        </Reveal>

        <CardCarousel
          className="mt-6"
          gridClass="md:grid-cols-3"
          label="Forfaits mensuels après livraison"
        >
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08} className="flex">
              <Card featured={plan.featured} glass className="w-full">
                <PlanContent plan={plan} />
              </Card>
            </Reveal>
          ))}
        </CardCarousel>

        <Reveal>
          <p className="mt-16 font-[family-name:var(--font-display)] text-[1.15rem] font-semibold">
            Heures à la demande
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-6 grid gap-8 rounded-[var(--radius)] border border-white/15 bg-white/[0.07] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_44px_rgba(0,0,0,0.5)] backdrop-blur-2xl md:grid-cols-[0.85fr_1.15fr] md:items-center">
            <div>
              <p className="tnum font-[family-name:var(--font-mono)] text-[2rem] font-bold leading-tight">
                250 – 350{" "}
                <span className="text-base text-[var(--accent)]">DH / heure</span>
              </p>
              <p className="mt-2 text-[0.84rem] text-[var(--muted)]">
                Facturé uniquement quand vous en avez besoin
              </p>
              <p className="mt-4 text-[0.94rem] leading-relaxed text-[var(--muted)]">
                Pas d&apos;engagement mensuel. Vous me contactez pour une
                modification ponctuelle, je la réalise et je vous facture à la fin
                de l&apos;intervention. Attention : 2h de modifications + 1 bug
                critique = déjà 700-900 DH. Le forfait Croissance revient souvent
                moins cher.
              </p>
            </div>
            <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-3.5 text-[0.93rem]">
              {HOURLY_DETAILS.map((d) => (
                <div key={d.k} className="contents">
                  <dt className="font-[family-name:var(--font-mono)] text-[0.68rem] uppercase tracking-[0.07em] text-[var(--accent)]">
                    {d.k}
                  </dt>
                  <dd className="text-[var(--ink)]/85">{d.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-10 max-w-[64ch] text-[0.92rem] leading-relaxed text-[var(--muted)]">
            <b className="text-[var(--ink)]">La première année est offerte</b> :
            hébergement et domaine inclus dans le prix de création. Le forfait
            mensuel démarre à partir de la 2ᵉ année — ou dès la première année si
            vous souhaitez le suivi complet immédiatement.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
