"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/media/Photo";
import { Wave } from "@/components/ui/Blocks";
import { images, type Img } from "@/content/images";
import { durations, inclusions, packages, rooms, idr, eur, type Nights, type PackageKey, type RoomKey } from "@/content/packages";

const roomOrder: RoomKey[] = ["double", "twin", "quad"];

const photo: Record<PackageKey, { image: Img; position?: string }> = {
  balance: { image: images.surfWalk, position: "50% 55%" },
  yogi: { image: images.restorative, position: "50% 40%" },
  surf: { image: images.surfShaka, position: "40% 40%" },
};

/** Stay-length switch over the three package rows (tall photo beside a bordered price box, alternating sides). */
export function PackageExplorer() {
  const [nights, setNights] = useState<Nights>(7);

  return (
    <div>
      <fieldset className="container-x text-center">
        <legend className="t-label mx-auto mb-4 text-heading">Choose your length of stay</legend>
        <div className="mx-auto grid max-w-[46rem] grid-cols-5 border border-line">
          {durations.map((n) => (
            <label key={n} className="relative cursor-pointer border-r border-line last:border-r-0">
              <input
                type="radio"
                name="nights"
                value={n}
                checked={nights === n}
                onChange={() => setNights(n)}
                className="peer absolute inset-0 cursor-pointer opacity-0"
              />
              <span className="flex min-h-14 flex-col items-center justify-center bg-mist px-2 text-heading transition-colors duration-300 peer-checked:bg-deep peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-4 peer-focus-visible:outline-white">
                <span className="text-[1rem] font-bold leading-tight">{n}</span>
                <span className="text-[0.75rem] uppercase tracking-[0.08em]">nights</span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-[0.9375rem] font-semibold text-deep" aria-live="polite">
          {nights} nights / {nights + 1} days
        </p>
      </fieldset>

      <div className="container-x mt-12">
        {packages.map((p, i) => {
          const reverse = i % 2 === 1;
          return (
            <article
              key={p.key}
              id={p.key}
              aria-labelledby={`pkg-${p.key}`}
              className={`grid scroll-mt-[calc(var(--header-h)+1.5rem)] ${reverse ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]"}`}
            >
              <div className={`overflow-hidden ${reverse ? "lg:order-2" : ""}`} data-reveal={reverse ? "right" : "left"}>
                <Photo
                  image={photo[p.key].image}
                  ratio={{ base: "4/3", md: "16/9", lg: "auto" }}
                  sizes="(min-width: 1024px) 475px, 100vw"
                  position={photo[p.key].position}
                  className="h-full"
                  frameClassName="lg:h-full"
                />
              </div>
              <div className={`border border-line bg-white px-6 py-10 sm:px-10 lg:px-12 ${reverse ? "lg:order-1" : ""}`}>
                <h2 id={`pkg-${p.key}`} className="t-title t-row text-teal">
                  {p.name} package – all inclusive
                </h2>
                <Wave className="mt-3 text-lagoon" />
                <p className="mt-4 italic text-deep">{p.tagline}</p>
                <p className="t-small mt-2">{p.summary}</p>

                <div className="mt-7 grid gap-8 md:grid-cols-[1fr_13rem]">
                  <div>
                    <h3 className="t-label text-heading">Included in {nights} nights</h3>
                    <ul className="t-small mt-3 divide-y divide-line border-y border-line">
                      {inclusions(p, nights).map((inc) => (
                        <li key={inc} className="flex gap-3 py-2">
                          <ArrowRight aria-hidden className="mt-[0.35em] size-4 shrink-0 text-teal" strokeWidth={2} />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <dl className="divide-y divide-line self-start border border-line bg-mist text-center">
                    {roomOrder.map((r) => {
                      const price = p.prices[nights][r];
                      return (
                        <div key={r} className="px-4 py-4">
                          <dt className="text-[0.8125rem] italic text-deep">
                            {rooms[r].label}
                            {r === "double" && <sup aria-hidden>*</sup>}
                          </dt>
                          <dd className="mt-1">
                            <span className="block text-[1.25rem] font-bold tabular-nums text-deep">{idr(price.idr)}</span>
                            <span className="block text-[0.8125rem] tabular-nums">{eur(price.eur)}</span>
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>

                <div className="mt-8">
                  <a
                    href={p.bookingUrl}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-12 items-center justify-center bg-lagoon px-9 text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:bg-deep hover:text-white"
                  >
                    Book {p.name}
                    <span className="sr-only"> package (opens the booking site in a new tab)</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
