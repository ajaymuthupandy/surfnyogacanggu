import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/*
 * Buttons as on the original site: square corners, small uppercase tracked label.
 *   solid         lagoon fill (the original "Book now"), deep teal on hover
 *   outline       the Elementor kit default: deep-teal border, fills on hover
 *   white         white fill on photos (the hero's "Take me there")
 *   outline-white thin white border on photos and dark bands
 */
type Variant = "solid" | "outline" | "white" | "outline-white";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 px-9 py-3 text-[0.8125rem] font-semibold uppercase leading-none tracking-[0.12em] transition-colors duration-300 select-none disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  solid: "bg-lagoon text-ink hover:bg-deep hover:text-white",
  outline: "border-2 border-deep text-deep hover:bg-deep hover:text-white",
  white: "bg-white text-deep hover:bg-lagoon hover:text-ink",
  "outline-white": "border-2 border-white text-white hover:bg-white hover:text-deep",
};

export function buttonClass(variant: Variant = "solid", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

type LinkProps = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function ButtonLink({ href, variant = "solid", children, className = "", ...rest }: LinkProps) {
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={buttonClass(variant, className)} {...(newTab ? { target: "_blank", rel: "noopener" } : {})} {...rest}>
        {children}
        {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

/** Inline text link in deep teal. */
export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const cls = `inline-flex min-h-11 items-center font-semibold text-deep underline decoration-lagoon decoration-2 underline-offset-4 hover:decoration-deep ${className}`;
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
