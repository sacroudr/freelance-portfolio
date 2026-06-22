// ── Offer configuration ──────────────────────────────────────────────
// Single place to edit the "Grand Slam Offer" levers as the business evolves.

export interface Testimonial {
  name: string;
  business: string; // e.g. "Roulez Car"
  sector: string; // e.g. "Location de voitures"
  quote: string;
  metric?: string; // e.g. "+40% de demandes en 2 mois"
  photo?: string; // optional avatar URL
}

// No real clients yet → leave EMPTY to show the honest "premiers clients"
// placeholder. Add real entries here later; the Social Proof section renders
// them automatically. Never invent fake testimonials.
export const TESTIMONIALS: Testimonial[] = [];

// Honest counters — display ONLY if the number is real. Set to null to hide.
export const SITES_DELIVERED: number | null = null;
export const YEARS_EXPERIENCE: number | null = null;

// Honest scarcity: how many new projects Riad takes on per month.
export const MONTHLY_CAPACITY = 3;

// Launch bonus (free photo session on the Pro pack). Set to 0 once the slots
// are used up — the bonus block then disappears from the UI automatically.
export const LAUNCH_BONUS_SLOTS_REMAINING = 3;

// Estimated value shown (struck-through) on the Google Business bonus.
export const GOOGLE_BUSINESS_BONUS_VALUE = "800 DH";
