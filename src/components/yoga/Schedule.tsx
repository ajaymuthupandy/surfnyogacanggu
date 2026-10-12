import { schedule, type Slot } from "@/content/schedule";

const times = Array.from(new Set(schedule.flatMap((d) => d.slots.map((s) => s.time)))).sort();

function SlotLabel({ slot }: { slot: Slot }) {
  return (
    <span className="flex items-start gap-2">
      {slot.kind && (
        <span
          aria-hidden
          className={`mt-[0.4em] size-2 shrink-0 rounded-full ${slot.kind === "extra" ? "border-[1.5px] border-clay" : "bg-jungle"}`}
        />
      )}
      <span>
        {slot.title}
        {slot.kind === "workshop" && <span className="sr-only"> (workshop)</span>}
        {slot.kind === "extra" && <span className="sr-only"> (extra workshop)</span>}
      </span>
    </span>
  );
}

export function Schedule() {
  return (
    <div>
      <p className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full bg-jungle" /> Workshop
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full border-[1.5px] border-clay" /> Extra workshop
        </span>
        <span>Other sessions are yoga and meditation classes.</span>
      </p>

      {/* Desktop and tablet: a true timetable */}
      <div className="hidden md:block">
        <table className="w-full table-fixed border-collapse text-[0.875rem]">
          <caption className="sr-only">Weekly activities schedule</caption>
          <thead>
            <tr>
              <th scope="col" className="w-16 pb-3 text-left font-normal text-ink-soft">
                <span className="sr-only">Time</span>
              </th>
              {schedule.map((d) => (
                <th key={d.day} scope="col" className="pb-3 text-left t-eyebrow text-ocean">
                  <abbr title={d.day} className="no-underline">
                    {d.short}
                  </abbr>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {times.map((t) => (
              <tr key={t} className="border-t border-line align-top">
                <th scope="row" className="py-3 pr-3 text-left font-serif text-sm font-normal italic text-ink-soft">
                  {t}
                </th>
                {schedule.map((d) => {
                  const slot = d.slots.find((s) => s.time === t);
                  return (
                    <td key={d.day} className="py-3 pr-3 leading-snug">
                      {slot ? <SlotLabel slot={slot} /> : <span className="sr-only">No session</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: one disclosure per day, no horizontal scrolling */}
      <div className="border-t border-line md:hidden">
        {schedule.map((d, i) => (
          <details key={d.day} className="group border-b border-line" open={i === 0}>
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
              {d.day}
              <span aria-hidden className="text-xl font-light text-ocean transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <ul className="pb-4">
              {d.slots.map((s) => (
                <li key={s.time} className="grid grid-cols-[4rem_1fr] py-1.5 text-[0.9375rem]">
                  <span className="font-serif italic text-ink-soft">{s.time}</span>
                  <SlotLabel slot={s} />
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
