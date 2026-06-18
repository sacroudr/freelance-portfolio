import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";

const OPTIONS = [
  "Référencement SEO avancé",
  "Rédaction des textes",
  "Logo & identité visuelle",
  "Version arabe du site",
  "Pages supplémentaires",
  "Module réservation / RDV",
  "Séance photo du local",
  "Paiement en ligne",
];

export function Options() {
  return (
    <section id="options" className="section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">À la carte</span>
          <h2 className="section-title mt-5">
            Des options pour s&apos;adapter à votre projet
          </h2>
          <p className="lead mt-5">
            Ajoutez seulement ce dont vous avez besoin. Chaque option s&apos;ajoute
            simplement à votre devis.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-wrap gap-3">
            {OPTIONS.map((opt) => (
              <Tag key={opt}>{opt}</Tag>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
