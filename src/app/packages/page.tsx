import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow } from "@/components/ui/Blocks";
import { PackageExplorer } from "@/components/packages/PackageExplorer";
import { images } from "@/content/images";
import { extras, priceNotes, yogaPasses, idr } from "@/content/packages";
import { getActiveOffers } from "@/lib/cached";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Surf & Yoga Packages in Canggu: Prices for 3 to 13 Nights",
  description:
    "All-inclusive Balance, Surf and Yogi packages in Canggu, Bali, from 3 to 13 nights. Accommodation, breakfast and dinner, surf lessons with video analysis and daily yoga. Prices in IDR with euro guides.",
  alternates: { canonical: "/packages" },
  openGraph: { images: [{ url: "/og/packages.jpg", width: 1200, height: 630 }] },
};

const matrix: { label: string; balance: boolean; surf: boolean; yogi: boolean }[] = [
  { label: "Accommodation, breakfast and dinner", balance: true, surf: true, yogi: true },
  { label: "Two yoga classes a day", balance: true, surf: false, yogi: true },
  { label: "Mindful workshops", balance: true, surf: false, yogi: true },
  { label: "Surf lessons, equipment and board insurance", balance: true, surf: true, yogi: false },
  { label: "Video analysis (except Saturday)", balance: true, surf: true, yogi: false },
  { label: "Dry surf training equipment", balance: true, surf: true, yogi: false },
  { label: "Ice bath", balance: true, surf: true, yogi: true },
  { label: "Unlimited spring water, tea and coffee", balance: true, surf: true, yogi: true },
];

export default async function PackagesPage() {
  const offers = await getActiveOffers();
  return (
    <>
      <section className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <div className="container-x grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow>Packages</Eyebrow>
            <h1 className="t-h1 mt-5 text-ocean">
              All you need, <span className="italic text-jungle">in one booking.</span>
            </h1>
          </div>
          <div className="md:col-span-5 lg:col-span-4 lg:col-start-9">
            <p className="t-lead">
              Three all-inclusive packages, whether you’re here for the surf, the yoga, or both. Choose your length of
              stay to see prices for every room.
            </p>
          </div>
        </div>
        {offers.length > 0 && (
          <div className="container-x mt-10">
            <div className="flex flex-col gap-3 border-y border-line py-4 md:flex-row md:items-center md:gap-10">
              <h2 className="t-eyebrow shrink-0 text-clay">Current offers</h2>
              <ul className="flex flex-col gap-2 text-[0.9375rem] md:flex-row md:flex-wrap md:gap-x-8">
                {offers.map((o) => (
                  <li key={o.title}>
                    <span className="font-semibold">{o.title}</span> <span className="text-ink-soft">{o.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      <section className="section-y pt-12 md:pt-16" aria-label="Package prices">
        <div className="container-x">
          <PackageExplorer />
          <ul className="t-meta mt-8 space-y-1">
            {priceNotes.map((n, i) => (
              <li key={n}>
                {i === 2 && <span aria-hidden>* </span>}
                {n}
              </li>
            ))}
            <li>Want a different number of nights? We can tailor a package to your dates.</li>
          </ul>
        </div>
      </section>

      {/* Compare at a glance */}
      <section className="section-y border-t border-line bg-paper" aria-labelledby="compare">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>At a glance</Eyebrow>
            <h2 id="compare" className="t-h2 mt-5 text-ocean">
              What’s in each package
            </h2>
            <p className="mt-5 text-ink-soft">
              Surf lessons scale with your stay: 2 lessons for 3 nights, 3 for 5, 5 for 7, 7 for 10 and 9 for 13.
            </p>
          </div>
          {/* Phones: one block per inclusion, so labels never wrap into three lines beside four columns. */}
          <ul className="divide-y divide-line border-y border-line md:hidden">
            {matrix.map((row) => (
              <li key={row.label} className="py-4">
                <p className="font-medium">{row.label}</p>
                <ul className="mt-2 flex gap-5 text-[0.875rem]">
                  {(["balance", "surf", "yogi"] as const).map((k) => (
                    <li key={k} className={`flex items-center gap-1.5 ${row[k] ? "text-ink" : "text-ink-soft/70 line-through"}`}>
                      {row[k] ? <Check aria-hidden className="size-4 text-jungle" strokeWidth={2} /> : <Minus aria-hidden className="size-4" strokeWidth={1.5} />}
                      <span className="capitalize">{k}</span>
                      <span className="sr-only">{row[k] ? "included" : "not included"}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="max-md:hidden lg:col-span-8">
            <table className="w-full border-collapse text-left text-[0.9375rem]">
              <caption className="sr-only">Inclusions by package</caption>
              <thead>
                <tr className="border-b border-ocean/30">
                  <th scope="col" className="py-3 pr-4 font-normal text-ink-soft">
                    <span className="sr-only">Inclusion</span>
                  </th>
                  {["Balance", "Surf", "Yogi"].map((n) => (
                    <th key={n} scope="col" className="w-[17%] py-3 text-center font-serif text-lg font-normal text-ocean">
                      {n}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row.label} className="border-b border-line">
                    <th scope="row" className="py-3.5 pr-4 font-normal">
                      {row.label}
                    </th>
                    {(["balance", "surf", "yogi"] as const).map((k) => (
                      <td key={k} className="text-center">
                        {row[k] ? (
                          <Check aria-label="Included" className="mx-auto size-5 text-jungle" strokeWidth={2} />
                        ) : (
                          <Minus aria-label="Not included" className="mx-auto size-4 text-ink-soft/50" strokeWidth={1.5} />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Rooms reminder */}
      <section className="section-y" aria-labelledby="rooms-note">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <ul className="swipe-row lg:col-span-7" data-clip-group>
            {[
              { img: images.roomDouble, name: "Private Double" },
              { img: images.roomTwin, name: "Shared Twin" },
              { img: images.roomQuad, name: "Quadruple" },
            ].map((r) => (
              <li key={r.name}>
                <Photo image={r.img} ratio="3/4" sizes="(min-width: 640px) 20vw, 72vw" effect="clip" caption={r.name} />
              </li>
            ))}
          </ul>
          <div className="lg:col-span-4 lg:col-start-9">
            <Eyebrow>Your room</Eyebrow>
            <h2 id="rooms-note" className="t-h2 mt-5 text-ocean">
              Private Double, Shared Twin or Quadruple.
            </h2>
            <p className="mt-4 text-ink-soft">
              Every room has an en-suite bathroom with an open-air shower. Solo travellers in a Shared Twin may share with
              a fellow retreater.
            </p>
            <TextLink href="/retreat#rooms" className="mt-4 text-ocean">
              See the rooms
            </TextLink>
          </div>
        </div>
      </section>

      {/* Extras */}
      <section id="extras" className="section-y scroll-mt-[var(--header-h)] border-t border-line bg-sand-soft/60" aria-labelledby="extras-title">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>On-site extras</Eyebrow>
            <h2 id="extras-title" className="t-h2 mt-5 text-ocean">
              Add a massage, a lesson or a ride.
            </h2>
            <p className="mt-5 text-ink-soft">Book these during your stay. Prices as published by the camp.</p>
            <div className="mt-8">
              <ButtonLink href="/our-partners" variant="secondary">
                Partner offers
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <dl className="border-t border-line">
              {[...extras, ...yogaPasses.map((y) => ({ name: `Yoga ${y.name.toLowerCase()}`, price: `${idr(y.idr)} (≈ €${y.eur})`, note: undefined as string | undefined }))].map((e) => (
                <div key={e.name} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[1fr_auto] sm:gap-8" data-reveal>
                  <dt>
                    <span className="font-semibold">{e.name}</span>
                    {e.note && <span className="mt-1 block text-[0.9375rem] text-ink-soft">{e.note}</span>}
                  </dt>
                  <dd className="font-semibold tabular-nums text-ocean sm:text-right">{e.price}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ClosingCta
        image={images.diningTerrace}
        title="Questions before you book?"
        body="Message us on WhatsApp or by email with your dates and the package you’re considering. We normally reply within 24 hours."
        actions={
          <>
            <ButtonLink href={site.whatsappHref} variant="light">
              WhatsApp us
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light">
              Send a message
            </ButtonLink>
          </>
        }
      />
      <MotionController />
    </>
  );
}
