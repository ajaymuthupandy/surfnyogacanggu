import type { Metadata } from "next";
import { Flower2, HandHeart, TreePalm, UserRound, Waves } from "lucide-react";
import { MotionController } from "@/components/motion/MotionController";
import { Gallery } from "@/components/media/Gallery";
import { ButtonLink } from "@/components/ui/Button";
import { IconStrip, Intro, PageHero, QuoteBand, ReadyCta, RelatedTiles, RowText, SectionTitle, SplitRow } from "@/components/ui/Blocks";
import { Schedule } from "@/components/yoga/Schedule";
import { images } from "@/content/images";
import { yogaPasses, idr } from "@/content/packages";
import { booking } from "@/content/site";

export const metadata: Metadata = {
  title: "Yoga Retreat in Canggu: Daily Classes in a Bamboo Shala",
  description:
    "Two yoga classes a day in an open bamboo shala beside the rice fields of Padonan, Canggu, plus daily workshops: breathwork, journaling, ice baths, sound healing and more. Drop-ins from IDR 150,000.",
  alternates: { canonical: "/yoga" },
  openGraph: { images: [{ url: "/og/yoga.jpg", width: 1200, height: 630 }] },
};

const styles = "Hatha, vinyasa, power flow, warrior flow, hip opener, moon flow, arm balance, asana lab, inversions, yin, restorative, yoga nidra and meditation.";
const workshops = "Breathwork, ice bath, headstand, journaling, offering making, Bahasa class, cooking class, herbal drinks, tea ceremony, mala making, somatic healing and sound healing.";

export default function YogaPage() {
  return (
    <>
      <PageHero
        title="Yoga retreat in Canggu"
        intro="The Surf & Yoga retreat in Canggu is a very special place where you can explore your senses, reach a meditative state, enjoy moments of pure bliss and feel the unity that yoga creates through simple movement. Come and explore your mind and body with confidence."
        image={images.shalaSeated}
        position="50% 55%"
      />

      <div className="py-[var(--section-y)]">
        <IconStrip
          items={[
            { icon: TreePalm, label: "Outdoor shala" },
            { icon: Flower2, label: "Different styles" },
            { icon: HandHeart, label: "Experienced instructors" },
            { icon: UserRound, label: "Personalised classes" },
            { icon: Waves, label: "Aimed at improving your surf skills" },
          ]}
        />
      </div>

      <section className="container-x" aria-label="Yoga at the retreat">
        <SplitRow image={images.morningClass} position="55% 45%">
          <SectionTitle align="left" size="row">
            Daily yoga classes
          </SectionTitle>
          <RowText>
            <p>
              Yoga at Surf &amp; Yoga Canggu happens in our bamboo shala on the lawn, in the shade of palm trees next to the
              rice fields.
            </p>
            <p>
              Energise your body and centre your mind in the morning class, widen your knowledge in the daily workshops,
              and relax and stretch in the evening class.
            </p>
            <p>All props are provided (mats, blocks, bolsters and straps), so you can flow through your class with quality.</p>
          </RowText>
          <div className="mt-8">
            <ButtonLink href={booking.yogi}>Book now</ButtonLink>
          </div>
        </SplitRow>
        <SplitRow image={images.crowPose} reverse position="45% 45%">
          <SectionTitle align="left" size="row">
            Different styles
          </SectionTitle>
          <RowText>
            <p>
              Two classes a day, with a different focus each morning and a slower practice every evening. Classes are
              personalised and designed to support your surfing too: upper-body strength, endurance and flexibility.
            </p>
            <p>
              <strong className="font-semibold text-heading">Classes:</strong> {styles}
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.workshopCircle} position="55% 50%">
          <SectionTitle align="left" size="row">
            Afternoon workshops
          </SectionTitle>
          <RowText>
            <p>Workshops fill the afternoons, so there is always something to learn between the surf and the evening class.</p>
            <p>
              <strong className="font-semibold text-heading">Workshops:</strong> {workshops}
            </p>
          </RowText>
        </SplitRow>
      </section>

      <div className="mt-[var(--section-y)]">
        <QuoteBand image={images.shalaTriangle} quote="Yoga is the journey of the self, through the self, to the self." cite="The Bhagavad Gita" />
      </div>

      <section id="schedule" className="section-y scroll-mt-[var(--header-h)]" aria-labelledby="schedule-title">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="schedule-title">Drop-in classes &amp; passes</SectionTitle>
            <Intro>
              <p>
                Not staying with us? Join a class. Surf sessions usually begin after the morning yoga class, but can vary
                with conditions. The schedule may change, so ask us for the latest version before you arrive.
              </p>
            </Intro>
          </div>

          <div className="mt-10">
            <Schedule />
          </div>

          <div className="mx-auto mt-12 max-w-[44rem] overflow-x-auto">
            <table className="w-full border-collapse border border-line text-center text-[0.875rem]">
              <caption className="sr-only">Yoga class prices</caption>
              <thead>
                <tr className="border-b border-line">
                  <td className="p-4" />
                  {yogaPasses.map((p) => (
                    <th key={p.name} scope="col" className="border-l border-line p-4 font-semibold text-heading">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="p-4 font-semibold text-heading">
                    Yoga
                  </th>
                  {yogaPasses.map((p) => (
                    <td key={p.name} className="border-l border-line p-4">
                      {idr(p.idr)}
                      <span className="block text-muted">(≈ €{p.eur})</span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
            <ul className="mt-3 space-y-1 text-[0.8125rem] italic">
              <li>* 20% discount for KITAS holders.</li>
              <li>** Prices are subject to 15% government and service taxes.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pb-[var(--section-y)]" aria-label="Yoga gallery">
        <div className="container-x">
          <div className="mx-auto max-w-[60rem]">
            <Gallery items={[images.malaMaking, images.journaling, images.headstand, images.oracleCards, images.bowPose]} />
          </div>
        </div>
      </section>

      <ReadyCta />
      <RelatedTiles keys={["location", "surf", "packages"]} />
      <MotionController />
    </>
  );
}
