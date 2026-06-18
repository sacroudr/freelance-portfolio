import { CITY } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--line)]">
      <div className="container flex flex-wrap items-center justify-between gap-3 py-9 text-[0.9rem] text-[var(--muted)]">
        <span className="font-[family-name:var(--font-display)] text-[1.05rem] font-semibold text-[var(--ink)]">
          Riad
        </span>
        <span>
          © {new Date().getFullYear()} · Sites web professionnels · {CITY}
        </span>
      </div>
    </footer>
  );
}
