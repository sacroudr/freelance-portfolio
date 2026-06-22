import { Reveal } from "@/components/ui/Reveal";
import { MONTHLY_CAPACITY } from "@/data/offer";

/**
 * Honest scarcity (P4): a quiet line stating Riad's real monthly capacity — not
 * a fake countdown or invented "spots left". Edit MONTHLY_CAPACITY in data/offer.ts.
 */
export function CapacityNote() {
  return (
    <div className="container pt-4">
      <Reveal>
        <div className="card-surface mx-auto flex max-w-2xl items-center justify-center gap-3 rounded-full border border-[var(--line-strong)] bg-[var(--white)] px-5 py-3 text-center">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--accent)]"
            aria-hidden
          />
          <p className="text-[0.85rem] leading-snug text-[var(--muted-dark)]">
            Je prends actuellement{" "}
            <span className="font-semibold text-[var(--ink)]">
              {MONTHLY_CAPACITY} nouveaux projets
            </span>{" "}
            par mois pour garantir un accompagnement de qualité à chaque client.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
