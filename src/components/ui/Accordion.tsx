"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ChevronRight } from "lucide-react";
import type { Faq } from "@/content/faqs";

/**
 * WAI-ARIA accordion: each header is a real <button> inside a heading, with
 * aria-expanded / aria-controls. Panels animate height via CSS grid rows, so
 * closed content is removed from the tab order with `inert`.
 */
export function Accordion({ items, headingLevel = 3 }: { items: Faq[]; headingLevel?: 2 | 3 | 4 }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";

  // Bars styled after the original's FAQ accordion: tinted when closed, deep teal when open.
  return (
    <div className="space-y-1.5">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div key={item.q} className={`border ${isOpen ? "border-deep" : "border-foam"}`}>
            <H className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors duration-300 ${
                  isOpen ? "bg-deep text-white" : "bg-foam text-deep hover:bg-lagoon/40"
                }`}
              >
                <ChevronRight
                  aria-hidden
                  className={`size-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                  strokeWidth={2.25}
                />
                <span className="text-[0.9375rem] font-semibold leading-snug">{item.q}</span>
              </button>
            </H>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-400 ease-[var(--ease-out-soft)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="t-small bg-white px-5 py-5">
                  <p>{item.a}</p>
                  {item.links && (
                    <ul className="mt-2 flex flex-wrap gap-x-6">
                      {item.links.map((l) => (
                        <li key={l.href}>
                          {/^https?:/.test(l.href) ? (
                            <a href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
                              {l.label}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ) : (
                            <Link href={l.href} className="inline-flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
                              {l.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
