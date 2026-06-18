import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-[var(--ink)] text-[#08080a] hover:bg-white active:scale-[0.98]",
  ghost: "border border-[var(--line-strong)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98]",
};

const sizes: Record<Size, string> = {
  sm: "text-[0.9rem] px-4 py-2.5",
  md: "text-[0.95rem] px-5 py-3",
  lg: "text-base px-6 py-3.5",
};

export interface ButtonProps {
  className?: string;
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  asChild?: boolean;
  children?: React.ReactNode;
}

// Combine both potential prop sets gracefully into a unified component signature.
export type ButtonActionProps = ButtonProps & 
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonProps> & 
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonProps>;

export const Button = React.forwardRef<HTMLElement, ButtonActionProps>(
  ({ className, variant = "primary", size = "md", href, external, asChild = false, ...props }, ref) => {
    const baseClassName = cn(
      "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 will-change-transform disabled:opacity-50 disabled:pointer-events-none",
      variants[variant],
      sizes[size],
      className
    );

    if (asChild) {
      return (
        <Slot ref={ref} className={baseClassName} {...props} />
      );
    }

    if (href) {
      const isExternal = external ?? (href.startsWith("http") || href.startsWith("mailto"));
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={baseClassName}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        />
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        className={baseClassName}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      />
    );
  }
);

Button.displayName = "Button";
