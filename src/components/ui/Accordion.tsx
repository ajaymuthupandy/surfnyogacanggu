"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/content/faqs";

/**
 * WAI-ARIA accordion: each header is a real <button> inside a heading, with
 * aria-expanded / aria-controls. Panels animate height via CSS grid rows, so
 * closed content is removed from the tab order with `inert`.
 */
export function Accordion({
  items,
  headingLevel = 3,
  tone = "light",
}: {
  items: Faq[];
  headingLevel?: 2 | 3 | 4;
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  const line = tone === "dark" ? "border-line-dark" : "border-line";
  const muted = tone === "dark" ? "text-ivory/75" : "text-ink-soft";

  return (
    <div className={`border-t ${line}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div key={item.q} className={`border-b ${line}`}>
            <H className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left md:py-6"
              >
                <span className="text-[1.0625rem] font-semibold leading-snug [text-wrap:pretty] md:text-lg">{item.q}</span>
                <span
                  aria-hidden
                  className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color] duration-500 ease-[var(--ease-out-soft)] ${
                    tone === "dark" ? "border-ivory/30 group-hover:bg-ivory/10" : "border-ocean/25 group-hover:bg-ocean/5"
                  } ${isOpen ? "rotate-45" : ""}`}
                >
                  <Plus className="size-4" strokeWidth={1.5} />
                </span>
              </button>
            </H>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-soft)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className={`max-w-2xl pb-7 pr-10 ${muted}`}>
                  <p>{item.a}</p>
                  {item.links && (
                    <ul className="mt-3 flex flex-wrap gap-x-6">
                      {item.links.map((l) => (
                        <li key={l.href}>
                          {/^https?:/.test(l.href) ? (
                            <a
                              href={l.href}
                              target="_blank"
                              rel="noopener"
                              className={`link-underline inline-flex min-h-11 items-center font-semibold ${tone === "dark" ? "text-ivory" : "text-ocean"}`}
                            >
                              {l.label}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          ) : (
                            <Link
                              href={l.href}
                              className={`link-underline inline-flex min-h-11 items-center font-semibold ${tone === "dark" ? "text-ivory" : "text-ocean"}`}
                            >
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
