import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WHATSAPP_URL } from "@/lib/site";

type Pack = {
  tier: string;
  name: string;
  who: string;
  specs: { k: string; v: string }[];
  features: string[];
  anchor: string;
  price: string;
  cta: string;
  featured?: boolean;
};

const PACKS: Pack[] = [
  {
    tier: "Standard",
    name: "Essentiel",
    who: "Vous n'existez pas encore en ligne — ou votre site actuel fait fuir vos clients. Ce pack vous installe une présence professionnelle et crédible, rapidement.",
    specs: [
      { k: "Livraison", v: "≤ 14 jours" },
      { k: "Pages", v: "5 – 7" },
      { k: "Vitesse mobile", v: "< 2 secondes" },
      { k: "Langues", v: "FR (+ AR en option)" },
    ],
    features: [
      "Design sur mesure validé avant développement — aucune surprise à la livraison",
      "Vos clients vous trouvent sur Google : pages optimisées SEO dès le premier jour",
      "Fiche Google Business configurée et vérifiée — vous apparaissez sur Maps",
      "Bouton WhatsApp direct : un prospect clique, il vous contacte en 2 secondes",
      "Formulaire de contact avec notification email instantanée",
      "Site rapide sur mobile même en 4G — aucun visiteur ne repart pour cause de lenteur",
      "Nom de domaine + hébergement offerts la première année",
      "Le code vous appartient — vous n'êtes jamais dépendant de moi",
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

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PACKS.map((pack, i) => (
            <Reveal key={pack.name} delay={i * 0.08} className="flex">
              <Card featured={pack.featured} glass className="w-full">
                <PackContent pack={pack} />
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
