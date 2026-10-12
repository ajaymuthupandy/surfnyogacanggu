import type { Metadata } from "next";
import { CalendarDays, Check, Flower2, Leaf, Minus, Sparkles, Utensils, Waves } from "lucide-react";
import { MotionController } from "@/components/motion/MotionController";
import { ButtonLink } from "@/components/ui/Button";
import { IconStrip, Intro, PageHero, ReadyCta, RelatedTiles, SectionTitle } from "@/components/ui/Blocks";
import { PackageExplorer } from "@/components/packages/PackageExplorer";
import { images } from "@/content/images";
import { extras, priceNotes, yogaPasses, idr } from "@/content/packages";
import { getActiveOffers } from "@/lib/cached";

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
      <PageHero
        title="Packages"
        intro="Select from our wide range of packages to suit all your needs and desires. From surf and yoga together to packages that focus more on one or the other, we have something for everyone."
        image={images.positivity}
        position="50% 45%"
      />

      <div className="pt-[var(--section-y)]">
        <IconStrip
          items={[
            { icon: Waves, label: "Surfing" },
            { icon: Flower2, label: "Yoga" },
            { icon: Leaf, label: "Wellness" },
            { icon: Utensils, label: "All inclusive" },
            { icon: CalendarDays, label: "Multiple durations" },
            { icon: Sparkles, label: "Extra activities" },
          ]}
        />
      </div>

      {offers.length > 0 && (
        <section className="container-x pt-10" aria-labelledby="offers">
          <div className="border-2 border-lagoon bg-foam px-6 py-6 text-center" data-reveal="up">
            <h2 id="offers" className="t-label text-deep">
              Current offers
            </h2>
            <ul className="mt-3 space-y-1 text-[0.9375rem]">
              {offers.map((o) => (
                <li key={o.title}>
                  <strong className="font-semibold text-heading">{o.title}.</strong> {o.detail}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section-y" aria-label="Package prices">
        <PackageExplorer />
        <div className="container-x">
          <ul className="mx-auto mt-8 max-w-[50rem] space-y-1 text-center text-[0.8125rem] italic">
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

      <section className="section-y bg-mist" aria-labelledby="compare">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="compare">Inclusions for all packages</SectionTitle>
            <Intro>
              <p>Surf lessons scale with your stay: 2 lessons for 3 nights, 3 for 5, 5 for 7, 7 for 10 and 9 for 13.</p>
            </Intro>
          </div>
          <div className="mx-auto mt-10 max-w-[56rem] overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse border border-line bg-white text-left text-[0.875rem]">
              <caption className="sr-only">Inclusions by package</caption>
              <thead>
                <tr className="bg-sea-deep text-white">
                  <th scope="col" className="px-4 py-3 font-normal">
                    <span className="sr-only">Inclusion</span>
                  </th>
                  {["Balance", "Surf", "Yogi"].map((n) => (
                    <th key={n} scope="col" className="t-label w-[18%] px-2 py-3 text-center text-white">
                      {n}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((row) => (
                  <tr key={row.label} className="border-t border-line even:bg-mist">
                    <th scope="row" className="px-4 py-3 font-normal">
                      {row.label}
                    </th>
                    {(["balance", "surf", "yogi"] as const).map((k) => (
                      <td key={k} className="text-center">
                        {row[k] ? (
                          <Check aria-label="Included" className="mx-auto size-5 text-teal" strokeWidth={2.25} />
                        ) : (
                          <Minus aria-label="Not included" className="mx-auto size-4 text-muted" strokeWidth={1.5} />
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

      <section id="extras" className="section-y scroll-mt-[var(--header-h)]" aria-labelledby="extras-title">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="extras-title">Additional activities you can book onsite</SectionTitle>
          </div>
          <dl className="mx-auto mt-10 max-w-[50rem] border border-line">
            {[...extras, ...yogaPasses.map((y) => ({ name: `Yoga ${y.name.toLowerCase()}`, price: `${idr(y.idr)} (≈ €${y.eur})`, note: undefined as string | undefined }))].map((e) => (
              <div key={e.name} className="grid gap-1 border-b border-line px-5 py-4 last:border-b-0 sm:grid-cols-[1fr_auto] sm:gap-8">
                <dt>
                  <span className="font-semibold text-heading">{e.name}</span>
                  {e.note && <span className="mt-0.5 block text-[0.875rem]">{e.note}</span>}
                </dt>
                <dd className="font-semibold tabular-nums text-deep sm:text-right">{e.price}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 text-center">
            <ButtonLink href="/our-partners" variant="outline">
              Partner offers
            </ButtonLink>
          </div>
        </div>
      </section>

      <ReadyCta title="Questions before you book?" href="/contact" label="Get in touch">
        <p>Message us with your dates and the package you’re considering. We normally reply within 24 hours.</p>
      </ReadyCta>
      <RelatedTiles keys={["yoga", "surf", "retreat"]} />
      <MotionController />
    </>
  );
}
