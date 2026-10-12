"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/media/Photo";
import type { Img } from "@/content/images";

export type Room = { id: string; name: string; count: string; body: string; image: Img; details: string[] };

/** ARIA tabs over a bordered box (copy left, photo right), as on the original's "The Rooms". */
export function RoomTabs({ rooms }: { rooms: Room[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const last = rooms.length - 1;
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

  const room = rooms[active];

  return (
    <div>
      <div role="tablist" aria-label="Room types" className="flex flex-wrap" onKeyDown={onKey}>
        {rooms.map((r, i) => {
          const selected = i === active;
          return (
            <button
              key={r.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`tab-${r.id}`}
              aria-selected={selected}
              aria-controls={`panel-${r.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`-mb-px min-h-12 border px-5 py-3 text-[0.875rem] font-semibold transition-colors ${
                selected ? "border-line border-b-white bg-white text-deep" : "border-transparent text-heading hover:text-deep"
              }`}
            >
              {r.name}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`panel-${room.id}`}
        aria-labelledby={`tab-${room.id}`}
        tabIndex={0}
        key={room.id}
        className="tab-in grid border border-line bg-white md:grid-cols-2"
      >
        <div className="px-6 py-10 sm:px-10 lg:px-12">
          <h3 className="t-title t-row text-heading">{room.name}</h3>
          <span aria-hidden className="mt-4 block h-0.5 w-10 bg-lagoon" />
          <p className="t-small mt-5">{room.body}</p>
          <ul className="t-small mt-5 space-y-2">
            {room.details.map((d) => (
              <li key={d} className="flex gap-3">
                <ArrowRight aria-hidden className="mt-[0.35em] size-4 shrink-0 text-deep" strokeWidth={2} />
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.875rem] italic text-deep">{room.count} available</p>
        </div>
        <div className="p-3 md:p-4 md:pl-0">
          <Photo image={room.image} ratio={{ base: "4/3", md: "auto" }} sizes="(min-width: 768px) 560px, 100vw" className="h-full" frameClassName="md:h-full md:min-h-[22rem]" />
        </div>
      </div>
    </div>
  );
}
