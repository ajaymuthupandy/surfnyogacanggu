"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { durations, inclusions, packages, rooms, idr, eur, type Nights, type RoomKey } from "@/content/packages";

const roomOrder: RoomKey[] = ["double", "twin", "quad"];

export function PackageExplorer() {
  const [nights, setNights] = useState<Nights>(7);

  return (
    <div>
      <fieldset className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <legend className="t-eyebrow mb-3 text-jungle sm:sr-only">Length of stay</legend>
        <div className="grid grid-cols-5 rounded-[var(--radius-md)] border border-ocean/20 bg-paper p-1 sm:inline-grid">
          {durations.map((n) => (
            <label key={n} className="relative cursor-pointer">
              <input
                type="radio"
                name="nights"
                value={n}
                checked={nights === n}
                onChange={() => setNights(n)}
                className="peer absolute inset-0 cursor-pointer opacity-0"
              />
              <span className="flex min-h-11 flex-col items-center justify-center rounded-[3px] px-3 text-center transition-colors duration-300 peer-checked:bg-ocean peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ocean sm:min-w-24 sm:px-5">
                <span className="text-[0.9375rem] font-semibold leading-tight">{n}</span>
                <span className="text-[0.8125rem] leading-tight opacity-80">nights</span>
              </span>
            </label>
          ))}
        </div>
        <p className="text-[0.9375rem] font-semibold text-ocean" aria-live="polite">
          {nights} nights / {nights + 1} days
        </p>
      </fieldset>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {packages.map((p, i) => (
          <article
            key={p.key}
            id={p.key}
            aria-labelledby={`pkg-${p.key}`}
            className={`flex scroll-mt-[calc(var(--header-h)+1.5rem)] flex-col border p-6 md:p-8 ${
              i === 0 ? "on-dark border-ocean bg-ocean text-ivory" : "border-line bg-paper"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className={`font-serif text-sm italic ${i === 0 ? "text-lagoon" : "text-jungle"}`}>{p.tagline}</p>
              {i === 0 && <span className="shrink-0 rounded-full bg-lagoon px-2.5 py-0.5 text-[0.8125rem] font-semibold text-ocean-deep">Surf + yoga</span>}
            </div>
            <h3 id={`pkg-${p.key}`} className="mt-1 font-serif text-[2.5rem] leading-none [font-variation-settings:'opsz'_96]">
              {p.name}
            </h3>
            <p className={`mt-3 text-[0.9375rem] ${i === 0 ? "text-ivory/75" : "text-ink-soft"}`}>{p.summary}</p>

            <dl className={`mt-7 divide-y border-y ${i === 0 ? "divide-line-dark border-line-dark" : "divide-line border-line"}`}>
              {roomOrder.map((r) => {
                const price = p.prices[nights][r];
                return (
                  <div key={r} className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[0.9375rem]">
                      {rooms[r].label}
                      {r === "double" && <sup aria-hidden>*</sup>}
                    </dt>
                    <dd className="text-right">
                      <span className="block font-semibold tabular-nums">{idr(price.idr)}</span>
                      <span className={`block text-[0.8125rem] tabular-nums ${i === 0 ? "text-ivory/70" : "text-ink-soft"}`}>{eur(price.eur)}</span>
                    </dd>
                  </div>
                );
              })}
            </dl>

            <h4 className={`t-eyebrow mt-7 ${i === 0 ? "text-ivory/75" : "text-ink-soft"}`}>Included</h4>
            <ul className="mt-3 space-y-2 text-[0.9375rem]">
              {inclusions(p, nights).map((inc) => (
                <li key={inc} className="flex gap-3">
                  <Check aria-hidden className={`mt-1 size-4 shrink-0 ${i === 0 ? "text-lagoon" : "text-jungle"}`} strokeWidth={2} />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
            <a
              href={p.bookingUrl}
              target="_blank"
              rel="noopener"
              className={`group/btn flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] px-6 font-semibold transition-colors duration-300 ${
                i === 0 ? "bg-ivory text-ocean-deep hover:bg-lagoon-soft" : "bg-ocean text-ivory hover:bg-ocean-deep"
              }`}
            >
              Book {p.name}
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" strokeWidth={1.75} />
              <span className="sr-only"> package (opens the booking site in a new tab)</span>
            </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
