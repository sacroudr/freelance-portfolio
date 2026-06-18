import type { ReactNode } from "react";

/** Pill chip — border only, no fill. Used for à-la-carte options and stack tags. */
export function Tag({
  children,
  mono = false,
}: {
  children: ReactNode;
  mono?: boolean;
}) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--white)]",
        "px-4 py-2 text-[0.9rem] text-[var(--ink)] transition-colors duration-200",
        "hover:border-[var(--accent)] hover:text-[var(--accent)]",
        mono
          ? "font-[family-name:var(--font-mono)] text-[0.72rem] uppercase tracking-[0.06em]"
          : "",
      ].join(" ")}
    >
      {children}
    </span>
  );
}
