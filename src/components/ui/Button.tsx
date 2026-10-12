import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

type Variant = "primary" | "secondary" | "light" | "outline-light";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[var(--radius-md)] px-6 py-3 text-[0.9375rem] font-semibold leading-none tracking-[0.005em] transition-[background-color,color,border-color,box-shadow] duration-300 ease-[var(--ease-out-soft)] disabled:cursor-not-allowed disabled:opacity-60 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-ocean text-ivory hover:bg-ocean-deep active:bg-ink",
  secondary: "border border-ocean/35 text-ocean hover:border-ocean hover:bg-ocean/[0.04] active:bg-ocean/10",
  light: "bg-ivory text-ocean-deep hover:bg-lagoon-soft active:bg-lagoon",
  "outline-light": "border border-ivory/45 text-ivory hover:border-ivory hover:bg-ivory/[0.06]",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}

type LinkProps = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  /** Show an arrow; external links get a diagonal arrow automatically. */
  arrow?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function ButtonLink({ href, variant = "primary", children, className = "", arrow = true, ...rest }: LinkProps) {
  const external = isExternal(href);
  const Icon = external && href.startsWith("http") ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <Icon
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover/btn:translate-x-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  );
  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={buttonClass(variant, className)}
        {...(newTab ? { target: "_blank", rel: "noopener" } : {})}
        {...rest}
      >
        {content}
        {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {content}
    </Link>
  );
}

/** Quiet inline call to action: text with an underline that retracts on hover and an arrow that nudges. */
export function TextLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const external = /^https?:/.test(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const cls = `group/tl inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-semibold ${className}`;
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <Icon aria-hidden className="size-4 transition-transform duration-300 group-hover/tl:translate-x-1" strokeWidth={1.75} />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {inner}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
