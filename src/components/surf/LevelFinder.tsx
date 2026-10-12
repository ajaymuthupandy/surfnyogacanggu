"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import type { SurfLevel } from "@/content/surf";

/** ARIA tabs: arrow keys move between levels, Home/End jump to the ends. */
export function LevelFinder({ levels }: { levels: SurfLevel[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const last = levels.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const level = levels[active];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* A vertical list at every size: on phones a horizontal scroller hid three of the five levels. */}
      <div role="tablist" aria-label="Surf levels" aria-orientation="vertical" className="flex flex-col gap-2 lg:col-span-4 lg:gap-0 lg:border-t lg:border-line-dark" onKeyDown={onKey}>
        {levels.map((l, i) => {
          const selected = i === active;
          return (
            <button
              key={l.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${l.id}`}
              aria-selected={selected}
              aria-controls={`panel-${l.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex min-h-12 items-center gap-3 rounded-[var(--radius-md)] border px-4 py-3 text-left transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-b lg:border-line-dark lg:px-3 lg:py-5 ${
                selected ? "border-lagoon bg-ivory/[0.06] text-ivory" : "border-line-dark text-ivory/70 hover:text-ivory"
              }`}
            >
              <span className={`w-8 font-serif text-lg italic ${selected ? "text-lagoon" : ""}`}>{l.code}</span>
              <span className="text-[0.9375rem] font-semibold lg:text-base">{l.name}</span>
              <ArrowRight aria-hidden strokeWidth={1.5} className={`ml-auto size-4 text-lagoon transition-transform duration-500 ${selected ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} />
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${level.id}`} aria-labelledby={`tab-${level.id}`} tabIndex={0} className="lg:col-span-7 lg:col-start-6" key={level.id}>
        <div className="level-in">
          <p className="font-serif text-[4.5rem] leading-none text-lagoon [font-variation-settings:'opsz'_144]">{level.code}</p>
          <h3 className="t-h3 mt-4">{level.name}</h3>
          <p className="mt-4 max-w-xl text-ivory/80">{level.profile}</p>
          <h4 className="t-eyebrow mt-8 text-ivory/75">What we focus on</h4>
          <ul className="mt-3 border-t border-line-dark sm:columns-2 sm:gap-x-8">
            {level.focus.map((f) => (
              <li key={f} className="flex break-inside-avoid gap-3 border-b border-line-dark py-3 text-[0.9375rem]">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-lagoon" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
