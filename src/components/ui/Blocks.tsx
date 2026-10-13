import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Quote, type LucideIcon } from "lucide-react";
import { ButtonLink } from "./Button";
import { Photo } from "@/components/media/Photo";
import { SplitWords } from "@/components/motion/SplitWords";
import type { Img } from "@/content/images";
import { pageTiles, type TileKey } from "@/content/site";

/** The small wave mark the original sets under every section title. */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 36 8" width="36" height="8" fill="none" className={className}>
      <path
        pathLength={1}
        d="M1 4.5c2.8-3.2 5.2-3.2 8 0s5.2 3.2 8 0 5.2-3.2 8 0 5.2 3.2 8 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Uppercase teal title with the wave underneath. */
export function SectionTitle({
  children,
  id,
  as: H = "h2",
  align = "center",
  size = "section",
  tone = "teal",
  className = "",
}: {
  children: ReactNode;
  id?: string;
  as?: "h1" | "h2" | "h3";
  align?: "center" | "left" | "right";
  size?: "section" | "row";
  tone?: "teal" | "white" | "slate";
  className?: string;
}) {
  const color = tone === "white" ? "text-white" : tone === "slate" ? "text-slate" : "text-teal";
  const alignCls = align === "center" ? "text-center items-center" : align === "right" ? "text-right items-end" : "text-left items-start";
  return (
    <div className={`flex flex-col ${alignCls} ${className}`}>
      <H id={id} data-split className={`t-title ${size === "row" ? "t-row" : "t-section"} ${color}`}>
        <SplitWords>{children}</SplitWords>
      </H>
      <Wave className={`wave-draw mt-3 ${tone === "white" ? "text-white" : "text-lagoon"}`} />
    </div>
  );
}

/** Centred introduction paragraph(s) under a section title. */
export function Intro({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`prose-body mx-auto mt-6 max-w-[46rem] text-center ${className}`}>{children}</div>;
}

/** Full-width photo hero with the teal wash and a centred uppercase title (every page opens this way). */
export function PageHero({
  title,
  intro,
  image,
  position,
  tall = false,
  introUpper = false,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  image: Img;
  position?: string;
  tall?: boolean;
  introUpper?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      className={`on-dark relative isolate flex items-center overflow-hidden bg-ink text-white ${
        tall ? "min-h-[40rem] md:min-h-[44rem] lg:min-h-[100svh]" : "min-h-[24rem] md:min-h-[30rem] lg:min-h-[34rem]"
      }`}
    >
      <div className="hero-settle absolute inset-0 -z-10" data-parallax-hero>
        <Photo image={image} ratio="auto" sizes="100vw" priority position={position} className="h-full" frameClassName="h-full" />
      </div>
      <div aria-hidden className="hero-wash absolute inset-0 -z-10" />
      <div className="container-x pb-16 pt-[calc(var(--header-h)+3rem)] text-center lg:pt-[calc(var(--header-h)+5rem)]" data-hero-content>
        <h1 className="t-hero hero-words mx-auto max-w-[56rem]">
          <SplitWords>{title}</SplitWords>
        </h1>
        {intro && (
          <div
            className={`hero-up mx-auto mt-5 max-w-[48rem] text-white/95 ${
              introUpper ? "text-[0.875rem] font-medium uppercase leading-relaxed tracking-[0.04em] md:text-[0.9375rem]" : "text-[0.9375rem] leading-relaxed md:text-[1.0625rem]"
            }`}
          >
            {intro}
          </div>
        )}
        {children && <div className="hero-up mt-8 flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
      {tall && (
        <div aria-hidden className="scroll-cue absolute inset-x-0 bottom-6 hidden justify-center md:flex">
          <span className="scroll-cue-line" />
        </div>
      )}
    </section>
  );
}

/** Row of bordered boxes with a line icon and an uppercase label (under the Surf, Yoga and Packages heroes). */
export function IconStrip({ items }: { items: { icon: LucideIcon; label: string }[] }) {
  const cols = items.length === 6 ? "lg:grid-cols-6" : "lg:grid-cols-5";
  return (
    <div className="container-x">
      <ul className={`grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 ${cols}`}>
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex flex-col items-center gap-3 border-b border-r border-line px-3 py-7 text-center lg:py-9">
            <span data-reveal="bounce" className="inline-flex">
              <Icon aria-hidden className="size-9 text-teal" strokeWidth={1.1} />
            </span>
            <span className="t-label max-w-[12rem] text-heading">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * One half photo, one half text in a bordered white box. Rows stack edge to edge and
 * alternate sides, the way the original lays out its feature pages.
 */
export function SplitRow({
  image,
  position,
  reverse = false,
  children,
  id,
}: {
  image: Img;
  position?: string;
  reverse?: boolean;
  children: ReactNode;
  id?: string;
}) {
  return (
    <div id={id} className="grid scroll-mt-[calc(var(--header-h)+1rem)] lg:grid-cols-2">
      <div className={`overflow-hidden ${reverse ? "lg:order-2" : ""}`} data-reveal={reverse ? "wipe-right" : "wipe-left"}>
        <Photo
          image={image}
          ratio={{ base: "4/3", md: "16/9", lg: "auto" }}
          sizes="(min-width: 1024px) 570px, 100vw"
          position={position}
          className="h-full"
          frameClassName="lg:h-full lg:min-h-[24rem]"
        />
      </div>
      <div className={`flex flex-col justify-center border border-line bg-white px-6 py-10 sm:px-10 lg:px-12 lg:py-14 ${reverse ? "lg:order-1" : ""}`}>
        <div data-reveal="fade">{children}</div>
      </div>
    </div>
  );
}

/** Body copy inside a split row. */
export function RowText({ children }: { children: ReactNode }) {
  return <div className="t-small prose-body mt-6">{children}</div>;
}

/** The original's arrow list. */
export function ArrowList({ items, className = "" }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`t-small space-y-2.5 ${className}`}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <ArrowRight aria-hidden className="mt-[0.35em] size-4 shrink-0 text-teal" strokeWidth={2} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export type Tile = { title: string; text: string; href: string; image: Img; position?: string };

/** Photo tiles with a dark wash, a centred uppercase title, a short rule and a line of copy. */
export function Tiles({ tiles, size = "small", className = "" }: { tiles: Tile[]; size?: "large" | "small"; className?: string }) {
  const cols =
    tiles.length === 2 ? "sm:grid-cols-2" : tiles.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={`grid gap-2.5 ${cols} ${className}`}>
      {tiles.map((t, i) => (
        <li key={t.href + t.title} data-reveal="curtain" data-delay={i * 0.12}>
          <Link
            href={t.href}
            className={`tile on-dark relative isolate flex h-full flex-col items-center overflow-hidden px-6 pb-9 text-center text-white ${
              size === "large" ? "min-h-[24rem] pt-[12rem] lg:min-h-[28rem] lg:pt-[15rem]" : "min-h-[22rem] pt-[11rem] lg:min-h-[24rem] lg:pt-[12rem]"
            }`}
          >
            <div className="absolute inset-0 -z-10">
              <Photo
                image={t.image}
                ratio="auto"
                sizes={size === "large" ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                position={t.position}
                className="h-full"
                frameClassName="h-full"
              />
            </div>
            <div aria-hidden className="tile-wash absolute inset-0 -z-10" />
            <h3 className={`t-title text-white ${size === "large" ? "text-[1.5rem]" : "text-[1.3rem]"}`}>{t.title}</h3>
            <span aria-hidden className="tile-rule my-4 block h-0.5 w-10 bg-white" />
            <p className="max-w-[26rem] text-[0.875rem] leading-relaxed text-white">{t.text}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Three related-page tiles before the footer. */
export function RelatedTiles({ keys }: { keys: [TileKey, TileKey, TileKey] }) {
  return (
    <section aria-label="More to explore" className="container-x pb-[var(--section-y)]">
      <Tiles tiles={keys.map((k) => pageTiles[k])} />
    </section>
  );
}

/** Full-width photo band with a dark wash (quotes, the team invitation). */
export function PhotoBand({ image, position, children, label }: { image: Img; position?: string; children: ReactNode; label?: string }) {
  return (
    <section aria-label={label} className="on-dark relative isolate overflow-hidden bg-charcoal text-white" data-band>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <Photo image={image} ratio="auto" sizes="100vw" position={position} effect="parallax" className="h-full" frameClassName="h-full" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
      <div className="container-x py-24 text-center md:py-32 lg:py-40">{children}</div>
    </section>
  );
}

export function QuoteBand({ quote, cite, image, position }: { quote: string; cite?: string; image: Img; position?: string }) {
  return (
    <PhotoBand image={image} position={position} label="Quote">
      <figure className="mx-auto max-w-[46rem]" data-reveal="up">
        <Quote aria-hidden className="mx-auto size-11 rotate-180 text-white" strokeWidth={1} />
        <blockquote className="t-title mt-6 text-[1.125rem] leading-snug text-white md:text-[1.5rem]">“{quote}”</blockquote>
        {cite && <figcaption className="mt-6 text-sm text-white/90">– {cite}</figcaption>}
      </figure>
    </PhotoBand>
  );
}

/** "Ready for your trip of a lifetime?" — the closing line on every inner page of the original. */
export function ReadyCta({
  title = "Ready for your trip of a lifetime?",
  href = "/packages",
  label = "Take me there",
  children,
}: {
  title?: string;
  href?: string;
  label?: string;
  children?: ReactNode;
}) {
  return (
    // The section above already ends with section padding; only a full-bleed photo band needs space added on top.
    <section className="pb-[var(--section-y)] text-center [[data-band]+&]:pt-[var(--section-y)]">
      <div className="container-x" data-reveal="up">
        <h2 className="text-[1.5rem] font-normal text-heading md:text-[1.875rem]">{title}</h2>
        {children && <div className="mx-auto mt-4 max-w-[40rem]">{children}</div>}
        <div className="mt-7">
          <ButtonLink href={href}>{label}</ButtonLink>
        </div>
      </div>
    </section>
  );
}

/** Centred icon columns (phone, email, Instagram; getting here). */
export function InfoColumns({
  items,
  divided = false,
  tone = "deep",
}: {
  items: { icon: LucideIcon; label: string; value: ReactNode; href?: string; note?: string }[];
  /** Thin vertical rules between columns (from sm up). */
  divided?: boolean;
  tone?: "deep" | "slate";
}) {
  const ink = tone === "slate" ? "text-slate" : "text-deep";
  const iconInk = tone === "slate" ? "text-slate" : "text-teal";
  return (
    <ul
      className={`grid gap-10 text-center ${items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"} ${divided ? "sm:gap-0 sm:[&>li+li]:border-l sm:[&>li+li]:border-[#cfd3d1] sm:[&>li]:px-6" : ""}`}
    >
      {items.map(({ icon: Icon, label, value, href, note }, i) => {
        const external = href?.startsWith("http");
        return (
          <li key={label} data-reveal="up" data-delay={i * 0.12}>
            <Icon aria-hidden className={`mx-auto size-6 ${iconInk}`} strokeWidth={1.5} />
            <h3 className={`t-label mt-4 ${ink}`}>{label}</h3>
            <p className="mt-2 text-[0.9375rem]">
              {href ? (
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  className={`inline-flex min-h-11 items-center ${ink} hover:underline`}
                >
                  {value}
                  {external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              ) : (
                value
              )}
            </p>
            {note && <p className="mx-auto max-w-[18rem] text-sm text-muted">{note}</p>}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * A slow band of oversized words that drifts sideways and speeds up, or turns back, with the
 * visitor's scroll. Purely decorative (hidden from assistive tech); still without motion.
 */
export function Marquee({ words }: { words: string[] }) {
  const run = (k: number) => (
    <div key={k} className="flex shrink-0 items-center">
      {words.map((w, i) => (
        <span key={w + i} className="flex items-center">
          <span className={`t-title px-5 text-[clamp(2.25rem,1.4rem+4vw,5.25rem)] leading-none md:px-8 ${i % 2 ? "text-lagoon" : "text-teal"}`}>{w}</span>
          <Wave className="h-auto w-10 text-lagoon md:w-14" />
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden data-marquee className="overflow-hidden border-y border-line bg-sand py-7 md:py-10">
      <div data-marquee-track className="flex w-max">{[0, 1].map(run)}</div>
    </div>
  );
}
