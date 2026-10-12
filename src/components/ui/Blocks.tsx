import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import { Photo } from "@/components/media/Photo";
import type { Img } from "@/content/images";
import { booking } from "@/content/site";

/** Small uppercase label with a short rule; used sparingly to orient, not to decorate. */
export function Eyebrow({ children, tone = "jungle", className = "" }: { children: ReactNode; tone?: "jungle" | "lagoon" | "ink"; className?: string }) {
  const color = tone === "lagoon" ? "text-lagoon" : tone === "ink" ? "text-ink-soft" : "text-jungle";
  return (
    <p className={`t-eyebrow flex items-center gap-3 ${color} ${className}`}>
      <span aria-hidden className="h-px w-6 bg-current opacity-60" />
      {children}
    </p>
  );
}

/** Interior page opening: big serif title left, a quiet standfirst offset right, then an optional wide photo. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageRatio = "21/9",
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image?: Img;
  imageRatio?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7 lg:col-span-7">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="t-h1 mt-5 text-ocean">{title}</h1>
          </div>
          <div className="md:col-span-5 md:pb-2 lg:col-span-4 lg:col-start-9">
            <div className="t-lead">{intro}</div>
            {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
          </div>
        </div>
      </div>
      {image && (
        <div className="container-x mt-12 md:mt-16">
          <Photo image={image} ratio={imageRatio} sizes="(min-width: 1440px) 1344px, 100vw" priority className="[&>div]:max-md:!aspect-[4/3]" />
        </div>
      )}
    </section>
  );
}

/** Closing invitation used at the end of most pages. */
export function ClosingCta({
  title = "Ready for a week of surf, yoga and slow evenings?",
  body = "Choose a package and book online in a few steps, or message us first. We usually reply within 24 hours.",
  image,
  actions,
}: {
  title?: string;
  body?: string;
  image: Img;
  actions?: ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ocean-deep text-ivory">
      {/* Phones: the photo is a clear strip above the text. From md: it fills the right side, with the
          text side kept solid so the copy never sits on a busy image. */}
      <div className="relative aspect-[16/9] md:absolute md:inset-y-0 md:right-0 md:-z-10 md:aspect-auto md:w-[62%]" aria-hidden>
        <Photo image={image} ratio="auto" sizes="(min-width: 768px) 62vw, 100vw" className="h-full [&>div]:h-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-deep via-transparent to-transparent md:bg-gradient-to-r md:from-ocean-deep md:via-ocean-deep/40 md:to-transparent" />
      </div>
      <div className="container-x grid gap-10 pb-20 pt-8 md:grid-cols-12 md:py-28">
        <div className="md:col-span-6 lg:col-span-5" data-reveal>
          <Eyebrow tone="lagoon">Book your stay</Eyebrow>
          <h2 className="t-h2 mt-5">{title}</h2>
          <p className="mt-6 max-w-md text-ivory/85">{body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {actions ?? (
              <>
                <ButtonLink href={booking.home} variant="light">
                  Check availability
                </ButtonLink>
                <ButtonLink href="/packages" variant="outline-light">
                  Compare packages
                </ButtonLink>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Numbered list of short facts; reads as an index rather than a grid of icon cards. */
export function FactIndex({ items, tone = "light" }: { items: { title: string; body: string }[]; tone?: "light" | "dark" }) {
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  return (
    <ol className={`border-t ${line}`}>
      {items.map((it, i) => (
        <li key={it.title} className={`grid grid-cols-[2.5rem_1fr] gap-x-4 border-b py-6 md:grid-cols-[3.5rem_14rem_1fr] md:gap-x-8 ${line}`} data-reveal>
          <span className={`font-serif text-sm italic ${tone === "dark" ? "text-lagoon" : "text-jungle"}`}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className="t-h4">{it.title}</h3>
          <p className={`col-start-2 mt-1 md:col-start-3 md:mt-0 ${tone === "dark" ? "text-ivory/75" : "text-ink-soft"}`}>{it.body}</p>
        </li>
      ))}
    </ol>
  );
}
