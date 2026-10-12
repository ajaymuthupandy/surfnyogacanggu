import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow, PageHero } from "@/components/ui/Blocks";
import { images } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Location: Padonan, Canggu, 10 Minutes from Batu Bolong",
  description:
    "Surf & Yoga Canggu is in Padonan, a quiet corner of Canggu between rice fields and family homes, about 10 minutes from Batu Bolong, Echo Beach and Pererenan and 45 minutes to an hour from Bali's airport.",
  alternates: { canonical: "/location" },
  openGraph: { images: [{ url: "/og/location.jpg", width: 1200, height: 630 }] },
};

const beaches = [
  { name: "Batu Bolong", body: "The closest beach for most lessons, about 10 minutes away. Where complete beginners usually start." },
  { name: "Echo Beach", body: "A walk along the sand, surfers catching the bigger waves, and an adventure to watch." },
  { name: "Pererenan", body: "Warm sand under your feet for a beautiful me-time walk at sunset." },
];

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Location"
        title={
          <>
            Home isn’t a place, <span className="italic text-jungle">it’s a feeling.</span>
          </>
        }
        intro="Fancy stepping into the secluded retreat life while keeping your city comforts? Padonan gives you both."
        image={images.scooter}
        imageRatio="21/9"
      >
        <ButtonLink href={site.mapsHref} variant="secondary">
          Padonan on Google Maps
        </ButtonLink>
      </PageHero>

      <section className="section-y" aria-labelledby="area">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow>The area</Eyebrow>
            <h2 id="area" className="t-h2 mt-5 text-ocean" data-reveal>
              A quiet corner of hip Canggu.
            </h2>
          </div>
          <div className="prose-body text-ink-soft md:col-span-6 md:col-start-7" data-reveal>
            <p>
              Surf &amp; Yoga Canggu is in Padonan, in the Batu Bolong area. The retreat sits between rice fields and local
              families, a crescent-shaped secret spot surrounded by palm trees, ideal if you want to disconnect and
              recentre.
            </p>
            <p>
              When you want the buzz, it’s about a 10-minute drive to the beaches of Canggu, where you can catch waves,
              browse hundreds of shops for a handcrafted souvenir, relax at a beach restaurant and sip a cold coconut.
            </p>
          </div>
        </div>
      </section>

      {/* Distances: a measured, typographic index */}
      <section className="on-dark bg-ocean text-ivory" aria-labelledby="distances">
        <div className="container-x section-y grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow tone="lagoon">How far is it?</Eyebrow>
            <h2 id="distances" className="t-h2 mt-5">
              Short distances to the best surf points.
            </h2>
          </div>
          <dl className="grid gap-px overflow-hidden bg-line-dark sm:grid-cols-3 lg:col-span-8">
            {[
              ["10 min", "Batu Bolong beach", "by car or scooter"],
              ["10+", "Surf spots", "within easy reach of the camp"],
              ["45–60 min", "Ngurah Rai airport", "by private car"],
            ].map(([n, label, note]) => (
              <div key={label} className="flex flex-col-reverse justify-end bg-ocean p-6 md:p-8" data-reveal>
                <dt className="mt-4">
                  <span className="block text-[0.9375rem] font-semibold">{label}</span>
                  <span className="mt-1 block text-sm text-ivory/75">{note}</span>
                </dt>
                <dd className="font-serif text-[2.75rem] leading-none text-lagoon [font-variation-settings:'opsz'_96]">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-y" aria-labelledby="nature">
        <div className="container-x grid gap-14 md:grid-cols-12 md:items-center">
          <Photo
            image={images.penjor}
            ratio="4/5"
            sizes="(min-width: 768px) 42vw, 100vw"
            className="md:col-span-5"
            effect="clip"
            caption="A Balinese village street dressed for a ceremony. Photo: Ruben Hutabarat / Unsplash."
          />
          <div className="md:col-span-6 md:col-start-7">
            <Eyebrow>Explore nature</Eyebrow>
            <h2 id="nature" className="t-h2 mt-5 text-ocean" data-reveal>
              Rent a scooter, or just walk out of the gate.
            </h2>
            <p className="mt-6 text-ink-soft" data-reveal>
              Discover the neighbourhood around the retreat. You’ll find typical Balinese rice fields everywhere and forget
              the world around you. Take a seat and watch the local farmers at work.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line bg-paper" aria-labelledby="beaches">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <Eyebrow>Beaches</Eyebrow>
              <h2 id="beaches" className="t-h2 mt-5 text-ocean">
                Three beaches, three moods.
              </h2>
            </div>
          </div>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {beaches.map((b, i) => (
              <li key={b.name} className="border-t border-ocean/30 pt-6" data-reveal>
                <span className="font-serif text-sm italic text-jungle">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 mt-2 text-ocean">{b.name}</h3>
                <p className="mt-3 text-ink-soft">{b.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y" aria-labelledby="getting-here">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Getting here</Eyebrow>
            <h2 id="getting-here" className="t-h2 mt-5 text-ocean">
              We’ll meet you at the airport.
            </h2>
            <p className="mt-6 text-ink-soft">Transfers, visas and directions, in one place.</p>
            <TextLink href="/faqs" className="mt-6 text-ocean">
              More travel questions
            </TextLink>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <dl className="divide-y divide-line border-y border-line">
              <div className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr]">
                <dt className="font-semibold">Airport transfer</dt>
                <dd className="text-ink-soft">
                  Private air-conditioned car, IDR 550,000 (≈ €30). The drive takes 45 minutes to an hour. Currently free
                  with stays of 7 nights or more.
                </dd>
              </div>
              <div className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr]">
                <dt className="font-semibold">Visas</dt>
                <dd className="text-ink-soft">
                  Check current requirements on the{" "}
                  <a href="https://evisa.imigrasi.go.id/" target="_blank" rel="noopener" className="link-underline text-ocean">
                    official Indonesian e-Visa site<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  .
                </dd>
              </div>
              <div className="grid gap-1 py-5 sm:grid-cols-[12rem_1fr]">
                <dt className="font-semibold">Exact directions</dt>
                <dd className="text-ink-soft">
                  <a href={site.whatsappHref} target="_blank" rel="noopener" className="link-underline inline-block py-1 text-ocean">
                    Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                  </a>{" "}
                  for a map pin before you travel.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <ClosingCta image={images.positivity} title="All together, a place to kick back and live as you like." />
      <MotionController />
    </>
  );
}
