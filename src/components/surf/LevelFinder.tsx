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

  // Horizontal tabs above a bordered panel, like the original's "Find your level" box.
  return (
    <div className="border border-line bg-white">
      <div role="tablist" aria-label="Surf levels" className="grid grid-cols-2 border-b border-line sm:grid-cols-3 lg:grid-cols-5" onKeyDown={onKey}>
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
              className={`-mb-px flex min-h-14 items-center gap-2 border-b-2 px-4 py-3 text-left text-[0.8125rem] leading-snug transition-colors duration-300 ${
                selected ? "border-deep bg-white font-semibold text-deep" : "border-transparent bg-mist text-heading hover:text-deep"
              }`}
            >
              <span className="font-semibold">Level {l.code}</span>
              <span className="hidden xl:inline">{l.name}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" id={`panel-${level.id}`} aria-labelledby={`tab-${level.id}`} tabIndex={0} className="px-6 py-8 text-left sm:px-10" key={level.id}>
        <div className="tab-in">
          <h3 className="t-row font-bold text-teal">
            Level {level.code}: {level.name}
          </h3>
          <p className="t-small mt-3 italic">{level.profile}</p>
          <h4 className="t-label mt-6 text-heading">What we focus on</h4>
          <ul className="t-small mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {level.focus.map((f) => (
              <li key={f} className="flex gap-3">
                <ArrowRight aria-hidden className="mt-[0.35em] size-4 shrink-0 text-teal" strokeWidth={2} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
