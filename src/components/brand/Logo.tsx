import Link from "next/link";

type Props = { tone?: "dark" | "light"; className?: string };

/** Brand mark (from the official favicon) recoloured via CSS mask, with a Montserrat wordmark. */
export function Logo({ tone = "dark", className = "" }: Props) {
  return (
    <Link href="/" className={`inline-flex items-center gap-3 ${tone === "light" ? "text-white" : "text-deep"} ${className}`}>
      <span
        aria-hidden
        className="block h-10 w-[28px] shrink-0 bg-current lg:h-12 lg:w-[34px]"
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
        <span className="text-[1rem] font-bold uppercase tracking-[0.08em] lg:text-[1.125rem]">Surf &amp; Yoga</span>
        <span className="mt-1 text-[0.6875rem] font-medium lg:mt-1.5 lg:text-[0.75rem] uppercase tracking-[0.32em] opacity-90">Canggu Bali</span>
      </span>
    </Link>
  );
}
