import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CardCarousel } from "@/components/ui/CardCarousel";
import { WHATSAPP_URL } from "@/lib/site";
import {
  GOOGLE_BUSINESS_BONUS_VALUE,
  LAUNCH_BONUS_SLOTS_REMAINING,
} from "@/data/offer";

type Bonus = { label: string; value?: string };

type Pack = {
  tier: string;
  name: string;
  who: string;
  specs: { k: string; v: string }[];
  features: string[];
  bonuses?: Bonus[]; // always-included bonuses, shown as standalone blocks
  launchBonus?: string; // free launch bonus, gated by LAUNCH_BONUS_SLOTS_REMAINING
  anchor: string;
  price: string;
  cta: string;
  featured?: boolean;
};

const PACKS: Pack[] = [
  {
    tier: "Standard",
    name: "Essentiel",
    who: "Aujourd'hui, un client qui vous cherche sur Google ne vous trouve pas — ou trouve un concurrent à la place. Ce pack inverse ça en moins de 14 jours : vous devenez la première chose qu'il voit, et le premier qu'il appelle.",
    specs: [
      { k: "Livraison", v: "≤ 14 jours" },
      { k: "Pages", v: "5 – 7" },
      { k: "Vitesse mobile", v: "< 2 secondes" },
      { k: "Langues", v: "FR (+ AR en option)" },
    ],
    features: [
      "Design sur mesure validé avant développement — aucune surprise à la livraison",
      "Vos clients vous trouvent sur Google : pages optimisées SEO dès le premier jour",
      "Bouton WhatsApp direct : un prospect clique, il vous contacte en 2 secondes",
      "Formulaire de contact avec notification email instantanée",
      "Site rapide sur mobile même en 4G — aucun visiteur ne repart pour cause de lenteur",
      "Nom de domaine + hébergement offerts la première année",
      "Le code vous appartient — vous n'êtes jamais dépendant de moi",
    ],
    bonuses: [
      {
        label: "Fiche Google Business configurée et optimisée — vous apparaissez sur Maps",
        value: GOOGLE_BUSINESS_BONUS_VALUE,
      },
    ],
    anchor: "Agence : 8 000 – 30 000 DH",
    price: "5 000 – 8 000",
    cta: "Demander un devis",
  },
  {
    tier: "Pro",
    name: "Pro",
    who: "Votre site travaille pour vous, même quand vous dormez. Vos clients réservent, demandent un devis ou consultent votre catalogue — vous gérez tout depuis votre téléphone.",
    specs: [
      { k: "Livraison", v: "14 – 21 jours" },
      { k: "Pages", v: "7 – 12" },
      { k: "Vitesse mobile", v: "< 2 secondes" },
      { k: "Langues", v: "FR / AR / EN / ES" },
    ],
    features: [
      "Tout le Pack Essentiel inclus",
      "Espace de gestion privé : modifiez vos contenus, vos tarifs, vos photos vous-même",
      "Réservations et demandes de devis reçues directement en ligne — zéro appel manqué",
      "Notification WhatsApp à chaque nouvelle demande — vous répondez en temps réel",
      "Catalogue de produits ou services entièrement gérable, sans faire appel à un développeur",
      "Emails automatiques envoyés à vos clients (confirmation, rappel, remerciement)",
      "Site multilingue : touchez des clients francophones, arabophones et internationaux",
      "Formation incluse : vous êtes autonome dès le premier jour",
    ],
    bonuses: [
      {
        label: "Fiche Google Business configurée et optimisée — vous apparaissez sur Maps",
        value: GOOGLE_BUSINESS_BONUS_VALUE,
      },
    ],
    launchBonus:
      "Séance photo professionnelle de votre local ou de vos produits, offerte",
    anchor: "Agence sur mesure : 25 000 – 60 000 DH",
    price: "10 000 – 18 000",
    cta: "Demander un devis",
    featured: true,
  },
  {
    tier: "Sur Mesure",
    name: "Application web",
    who: "Votre besoin dépasse un site vitrine : vous avez besoin d'un vrai outil métier — plateforme client, gestion interne, automatisations. On construit exactement ce qu'il faut.",
    specs: [
      { k: "Livraison", v: "sur devis" },
      { k: "Fonctionnalités", v: "illimitées" },
      { k: "Vitesse mobile", v: "< 2 secondes" },
      { k: "Langues", v: "sur mesure" },
    ],
    features: [
      "Tout le Pack Pro inclus",
      "Gestion d'équipe avec rôles et permissions — chaque collaborateur voit ce qu'il doit voir",
      "Tableau de bord analytics : vous pilotez votre activité avec des données réelles",
      "Connexions API : paiement en ligne, WhatsApp Business, email automatisé, ERP",
      "Système de facturation et génération de devis directement depuis la plateforme",
      "Automatisations métier : relances, rappels, rapports — sans intervention manuelle",
      "Architecture évolutive : la plateforme grandit avec votre activité",
      "Documentation technique livrée — vous restez maître de votre outil",
    ],
    anchor: "Agence : 40 000 – 100 000 DH",
    price: "dès 15 000",
    cta: "Discutons de votre projet",
  },
];

function PackContent({ pack }: { pack: Pack }) {
  return (
    <>
      <span className="font-[family-name:var(--font-mono)] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
        {pack.tier}
      </span>
      <h3 className="mt-3 text-[1.6rem]">{pack.name}</h3>
      <p className="mt-3 min-h-[6em] text-[0.94rem] leading-relaxed text-[var(--muted)]">
        {pack.who}
      </p>

      <div className="mt-6 flex flex-col gap-3 border-b border-[var(--line)] pb-6">
        {pack.specs.map((s) => (
          <div key={s.k} className="spec-row">
            <span className="k">{s.k}</span>
            <span className="leader" />
            <span className="v">{s.v}</span>
          </div>
        ))}
      </div>

      <ul className="mt-6 flex flex-col gap-3 text-[0.92rem] leading-relaxed">
        {pack.features.map((f, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-[var(--accent)]" aria-hidden>
              —
            </span>
            <span className="text-[var(--ink)]/80">{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        {/* Standalone bonus blocks (Hormozi: bonuses with a displayed value
            widen the price-to-value gap more than another feature bullet). */}
        {(pack.bonuses?.length || (pack.launchBonus && LAUNCH_BONUS_SLOTS_REMAINING > 0)) && (
          <div className="mb-6 flex flex-col gap-2.5">
            {pack.bonuses?.map((b, i) => (
              <div
                key={i}
                className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/[0.07] p-3"
              >
                <p className="font-[family-name:var(--font-mono)] text-[0.58rem] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Bonus inclus
                </p>
                <p className="mt-1 text-[0.84rem] leading-snug text-[var(--ink)]/85">
                  {b.label}
                </p>
                {b.value && (
                  <p className="mt-1 text-[0.76rem] text-[var(--muted)]">
                    <s>valeur estimée {b.value}</s>{" "}
                    <span className="font-semibold text-[var(--accent)]">
                      — offerte
                    </span>
                  </p>
                )}
              </div>
            ))}

            {pack.launchBonus && LAUNCH_BONUS_SLOTS_REMAINING > 0 && (
              <div className="rounded-xl border border-[var(--accent)]/45 bg-[var(--accent)]/[0.1] p-3">
                <p className="font-[family-name:var(--font-mono)] text-[0.58rem] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Bonus de lancement · {LAUNCH_BONUS_SLOTS_REMAINING} premiers clients
                </p>
                <p className="mt-1 text-[0.84rem] leading-snug text-[var(--ink)]/85">
                  {pack.launchBonus}
                </p>
              </div>
            )}
          </div>
        )}

        <p className="text-[0.8rem] text-[var(--muted)]">
          <s className="decoration-[var(--accent)]">{pack.anchor}</s>
        </p>
        <p className="tnum mt-1 font-[family-name:var(--font-mono)] text-[clamp(1.7rem,2.4vw,2.1rem)] font-bold leading-tight">
          {pack.price}{" "}
          <span className="text-[1rem] text-[var(--accent)]">DH</span>
        </p>
        <Button
          href={WHATSAPP_URL}
          variant={pack.featured ? "primary" : "ghost"}
          size="md"
          className="mt-6 w-full"
        >
          {pack.cta}
        </Button>
      </div>
    </>
  );
}

export function Packs() {
  return (
    <section id="offres" className="section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Les offres</span>
          <h2 className="section-title mt-5">
            Choisissez la formule adaptée à votre activité
          </h2>
          <p className="lead mt-5">
            Trois formules claires, du site vitrine au sur-mesure. Le nom de
            domaine et l&apos;hébergement sont offerts la première année — sur
            chaque offre.
          </p>
        </Reveal>

        <CardCarousel
          className="mt-14"
          gridClass="md:grid-cols-2 lg:grid-cols-3"
          label="Offres de création de site"
        >
          {PACKS.map((pack, i) => (
            <Reveal key={pack.name} delay={i * 0.08} className="flex">
              <Card featured={pack.featured} glass className="w-full">
                <PackContent pack={pack} />
              </Card>
            </Reveal>
          ))}
        </CardCarousel>

        {/* Guarantee — risk reversal, kept visually distinct (P2). */}
        <Reveal delay={0.1}>
          <div className="card-surface mt-8 flex flex-col gap-5 rounded-[var(--radius)] border border-[var(--accent)]/40 bg-[var(--accent)]/[0.06] p-7 shadow-[0_0_50px_-20px_rgba(124,140,255,0.45)] sm:flex-row sm:items-center sm:gap-7 sm:p-9">
            <div className="flex shrink-0 items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--accent)]/50 bg-[var(--accent)]/10 text-[var(--accent)]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden
                >
                  <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <h3 className="text-[1.35rem] leading-tight">Garantie 30 jours</h3>
            </div>
            <p className="max-w-[68ch] text-[0.95rem] leading-relaxed text-[var(--muted-dark)]">
              Après la mise en ligne, vous avez 30 jours pour me signaler tout ce
              qui ne vous convient pas — bug, ajustement de design, contenu à
              revoir. Je corrige sans frais supplémentaire. Si après ce délai le
              site ne fonctionne toujours pas comme convenu dans le devis initial,
              je continue à corriger jusqu&apos;à ce que ce soit réglé.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
