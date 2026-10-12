import Link from "next/link";

type Props = { tone?: "ink" | "light"; className?: string };

/** Brand mark (from the official favicon) recoloured via CSS mask, with a typeset wordmark. */
export function Logo({ tone = "ink", className = "" }: Props) {
  const color = tone === "light" ? "text-ivory" : "text-ocean";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${color} ${className}`}
    >
      <span
        aria-hidden
        className="block h-9 w-[25px] shrink-0 bg-current transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-rotate-6"
        style={{
          WebkitMaskImage: "url(/images/brand-mark-mono.webp)",
          maskImage: "url(/images/brand-mark-mono.webp)",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
        }}
      />
      <span className="sr-only">Home: </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.3rem] font-[450] tracking-[-0.01em] [font-variation-settings:'opsz'_36]">
          Surf &amp; Yoga
        </span>
        <span className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.3em] opacity-75">
          Canggu · Bali
        </span>
      </span>
    </Link>
  );
}
