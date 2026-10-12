import { schedule, type Slot } from "@/content/schedule";

const times = Array.from(new Set(schedule.flatMap((d) => d.slots.map((s) => s.time)))).sort();

function SlotLabel({ slot }: { slot: Slot }) {
  return (
    <span className="flex items-start gap-2">
      {slot.kind && (
        <span
          aria-hidden
          className={`mt-[0.4em] size-2 shrink-0 rounded-full ${slot.kind === "extra" ? "border-[1.5px] border-alert" : "bg-teal"}`}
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
      <p className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full bg-teal" /> Workshop
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full border-[1.5px] border-alert" /> Extra workshop
        </span>
        <span>Other sessions are yoga and meditation classes.</span>
      </p>

      {/* Desktop and tablet: a true timetable */}
      <div className="hidden md:block">
        <table className="w-full table-fixed border-collapse border border-line bg-white text-left text-[0.8125rem]">
          <caption className="sr-only">Weekly activities schedule</caption>
          <thead>
            <tr className="bg-sea-deep text-white">
              <th scope="col" className="w-16 px-3 py-3 text-left font-normal">
                <span className="sr-only">Time</span>
              </th>
              {schedule.map((d) => (
                <th key={d.day} scope="col" className="t-label px-2 py-3 text-left text-white">
                  <abbr title={d.day} className="no-underline">
                    {d.short}
                  </abbr>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {times.map((t) => (
              <tr key={t} className="border-t border-line align-top even:bg-mist">
                <th scope="row" className="px-3 py-3 text-left font-semibold text-deep">
                  {t}
                </th>
                {schedule.map((d) => {
                  const slot = d.slots.find((s) => s.time === t);
                  return (
                    <td key={d.day} className="px-2 py-3 leading-snug">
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
      <div className="border border-line bg-white md:hidden">
        {schedule.map((d, i) => (
          <details key={d.day} className="group border-b border-line last:border-b-0" open={i === 0}>
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-4 font-semibold text-deep group-open:bg-sea-deep group-open:text-white [&::-webkit-details-marker]:hidden">
              {d.day}
              <span aria-hidden className="text-xl font-light transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <ul className="px-4 py-3">
              {d.slots.map((s) => (
                <li key={s.time} className="grid grid-cols-[4rem_1fr] py-1.5 text-[0.9375rem]">
                  <span className="font-semibold text-deep">{s.time}</span>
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
