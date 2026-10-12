import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow } from "@/components/ui/Blocks";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Green Season in Bali: Why Surf November to February",
  description:
    "Why the rainy season is a great time for a surf and yoga trip to Bali: quieter line-ups, glassy mornings on the west coast, lower prices, and Galungan, Kuningan and Nyepi.",
  alternates: { canonical: "/green-season-in-bali" },
};

const reasons = [
  {
    title: "Cheaper and easier",
    body: "Villas, hotels, scooters and long-stay rentals are often 40–60% cheaper, with easy upgrades and far more availability.",
  },
  {
    title: "Quiet line-ups",
    body: "Instead of 20–60 people in the water, you often share waves with just a few, sometimes no one at all.",
  },
  {
    title: "Glassy mornings",
    body: "On Bali’s west coast (Canggu, Uluwatu, Bingin, Balangan, Padang) mornings are usually glassy with light offshore winds, for cleaner, longer, more powerful waves.",
  },
  {
    title: "Ceremony season",
    body: "Galungan and Kuningan fill the island with bamboo arches, ceremonies and offerings. Nyepi, the Day of Silence, shuts Bali down for 24 hours: no flights, no traffic, no lights.",
  },
];

export default function GreenSeasonPage() {
  return (
    <>
      <article>
        <header className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
          <div className="container-x grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Eyebrow>November to February</Eyebrow>
              <h1 className="t-h1 mt-5 text-ocean">
                Green season in Bali, <span className="italic text-jungle">for those who know.</span>
              </h1>
              <p className="t-lead measure mt-8">
                Most people think the rainy season is the worst time to visit Bali. For surfers, it might be the best.
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <Photo image={images.sunset} ratio="4/5" sizes="(min-width: 768px) 30vw, 100vw" priority caption="Sunset over the beach in Canggu." />
            </div>
          </div>
        </header>

        <section className="section-y" aria-label="Reasons to visit">
          <div className="container-x">
            <ol className="grid gap-x-10 gap-y-12 border-t border-line pt-12 md:grid-cols-2">
              {reasons.map((r, i) => (
                <li key={r.title} data-reveal>
                  <span className="font-serif text-sm italic text-jungle">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="t-h3 mt-2 text-ocean">{r.title}</h2>
                  <p className="measure mt-3 text-ink-soft">{r.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="on-dark bg-ocean text-ivory">
          <div className="container-x section-y grid gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <Eyebrow tone="lagoon">The weather</Eyebrow>
              <h2 className="t-h2 mt-5">And the rain?</h2>
            </div>
            <div className="md:col-span-5 md:col-start-8">
              <p className="text-ivory/80">
                Mostly short, warm tropical showers. Everything stays green and fresh, and sunsets are often even more
                dramatic. In short: cheaper, quieter, greener, more authentic, and in our view better for surfing than any
                other time of year.
              </p>
              <div className="mt-8">
                <ButtonLink href="/packages" variant="light">
                  See packages
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </article>

      <ClosingCta image={images.poolAerial} title="Trade the grey for a week of surf and yoga." />
      <MotionController />
    </>
  );
}
