import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Intro, PageHero, ReadyCta, RelatedTiles, RowText, SectionTitle, SplitRow } from "@/components/ui/Blocks";
import { images, type Img } from "@/content/images";

export const metadata: Metadata = {
  title: "Green Season in Bali: Why Surf November to February",
  description:
    "Why the rainy season is a great time for a surf and yoga trip to Bali: quieter line-ups, glassy mornings on the west coast, lower prices, and Galungan, Kuningan and Nyepi.",
  alternates: { canonical: "/green-season-in-bali" },
};

const reasons: { title: string; body: string; image: Img; position?: string }[] = [
  {
    title: "Cheaper and easier",
    body: "Villas, hotels, scooters and long-stay rentals are often 40–60% cheaper, with easy upgrades and far more availability.",
    image: images.roomDoubleAlt,
  },
  {
    title: "Quiet line-ups",
    body: "Instead of 20–60 people in the water, you often share waves with just a few, sometimes no one at all.",
    image: images.surfFirstWave,
    position: "50% 35%",
  },
  {
    title: "Glassy mornings",
    body: "On Bali’s west coast (Canggu, Uluwatu, Bingin, Balangan, Padang) mornings are usually glassy with light offshore winds, for cleaner, longer, more powerful waves.",
    image: images.sunset,
    position: "50% 60%",
  },
  {
    title: "Ceremony season",
    body: "Galungan and Kuningan fill the island with bamboo arches, ceremonies and offerings. Nyepi, the Day of Silence, shuts Bali down for 24 hours: no flights, no traffic, no lights.",
    image: images.templeShrine,
    position: "50% 40%",
  },
];

export default function GreenSeasonPage() {
  return (
    <>
      <PageHero
        title="Green season in Bali"
        intro="Most people think the rainy season, from November to February, is the worst time to visit Bali. For surfers, it might be the best."
        image={images.penjor}
        position="50% 35%"
      />

      <article>
        <section className="section-y" aria-labelledby="why">
          <div className="container-x" data-reveal="up">
            <SectionTitle id="why">Why come in the green season?</SectionTitle>
            <Intro>
              <p>Cheaper, quieter, greener and more authentic. Here’s why we love these months.</p>
            </Intro>
          </div>
        </section>

        <div className="container-x">
          {reasons.map((r, i) => (
            <SplitRow key={r.title} image={r.image} position={r.position} reverse={i % 2 === 1}>
              <SectionTitle as="h3" align="left" size="row">
                {r.title}
              </SectionTitle>
              <RowText>
                <p>{r.body}</p>
              </RowText>
            </SplitRow>
          ))}
        </div>

        <section className="section-y" aria-labelledby="rain">
          <div className="container-x" data-reveal="up">
            <SectionTitle id="rain">And the rain?</SectionTitle>
            <Intro>
              <p>
                Mostly short, warm tropical showers. Everything stays green and fresh, and sunsets are often even more
                dramatic. In short: cheaper, quieter, greener, more authentic, and in our view better for surfing than any
                other time of year.
              </p>
            </Intro>
          </div>
        </section>
      </article>

      <ReadyCta />
      <RelatedTiles keys={["surf", "retreat", "packages"]} />
      <MotionController />
    </>
  );
}
