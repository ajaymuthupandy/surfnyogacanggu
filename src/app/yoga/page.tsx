import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow, PageHero } from "@/components/ui/Blocks";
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

const styles = ["Hatha", "Vinyasa", "Power flow", "Warrior flow", "Hip opener", "Moon flow", "Arm balance", "Asana lab", "Inversions", "Yin", "Restorative", "Yoga nidra", "Meditation"];
const workshops = ["Breathwork", "Ice bath", "Headstand", "Journaling", "Offering making", "Bahasa class", "Cooking class", "Herbal drinks", "Tea ceremony", "Mala making", "Somatic healing", "Sound healing"];

export default function YogaPage() {
  return (
    <>
      <PageHero
        eyebrow="Yoga"
        title={
          <>
            Unroll your mat <span className="italic text-jungle">under the palms.</span>
          </>
        }
        intro="A special place to explore your senses, settle into a meditative state and feel the unity yoga creates through simple movement."
        image={images.shalaSeated}
      >
        <ButtonLink href="/packages#yogi">Yogi package</ButtonLink>
        <ButtonLink href="#schedule" variant="secondary" arrow={false}>
          Weekly schedule
        </ButtonLink>
      </PageHero>

      {/* The shala: calm, wide spacing, text-led */}
      <section className="section-y" aria-labelledby="shala">
        <div className="container-x grid gap-14 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <Photo image={images.crowPose} ratio="4/5" sizes="(min-width: 768px) 46vw, 100vw" effect="clip" caption="Practice in the 60 m² bamboo shala." />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <Eyebrow>The outdoor shala</Eyebrow>
            <h2 id="shala" className="t-h2 mt-5 text-ocean" data-reveal>
              Natural materials, a green tree view, and the wind in the palms.
            </h2>
            <div className="prose-body mt-6 text-ink-soft" data-reveal>
              <p>
                Classes happen in our bamboo shala on the lawn, in the shade of palm trees beside the rice fields.
                Energise in the morning class, widen your knowledge in the daily workshops, and relax and stretch in the
                evening.
              </p>
              <p>
                All props are provided (mats, blocks, bolsters and straps), so you can flow through class with quality.
                Classes are personalised and designed to support your surfing too: upper-body strength, endurance and
                flexibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Styles + workshops: typographic, not cards */}
      <section className="section-y bg-sand-soft/60" aria-labelledby="styles">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Different styles</Eyebrow>
            <h2 id="styles" className="t-h2 mt-5 text-ocean">
              From power flow to nidra.
            </h2>
            <p className="mt-6 text-ink-soft">
              Two classes a day, with a different focus each morning and a slower practice every evening. Workshops fill
              the afternoons.
            </p>
          </div>
          <div className="space-y-10 lg:col-span-7 lg:col-start-6">
            {[
              { title: "Morning and evening classes", items: styles },
              { title: "Afternoon workshops", items: workshops },
            ].map((group) => (
              <div key={group.title} data-reveal>
                <h3 className="t-eyebrow text-jungle">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li key={s} className="rounded-full border border-ocean/20 bg-paper/70 px-4 py-1.5 text-[0.9375rem] text-ocean">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="container-x mt-16 md:mt-20">
          <ul className="swipe-row">
            {[
              { img: images.journaling, label: "Journaling" },
              { img: images.headstand, label: "Headstand workshop" },
              { img: images.workshopCircle, label: "Afternoon circle" },
            ].map((w) => (
              <li key={w.label}>
                <Photo image={w.img} ratio="4/5" sizes="(min-width: 640px) 30vw, 72vw" effect="clip" caption={w.label} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Schedule */}
      <section id="schedule" className="section-y scroll-mt-[var(--header-h)]" aria-labelledby="schedule-title">
        <div className="container-x">
          <div className="mb-12 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <Eyebrow>This week at the shala</Eyebrow>
              <h2 id="schedule-title" className="t-h2 mt-5 text-ocean">
                Weekly schedule
              </h2>
            </div>
            <p className="text-ink-soft md:col-span-5 md:col-start-8 md:self-end">
              Surf sessions usually begin after the morning yoga class but can vary with conditions. The schedule may
              change; ask us for the latest version before you arrive.
            </p>
          </div>
          <Schedule />
        </div>
      </section>

      {/* Full-bleed calm moment */}
      <Photo image={images.shalaTriangle} ratio="21/9" sizes="100vw" effect="parallax" className="[&>div]:max-md:!aspect-[4/3]" position="50% 50%" />

      {/* Teacher + passes */}
      <section className="section-y" aria-labelledby="passes">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:items-start">
          <div className="grid items-start gap-6 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1 xl:grid-cols-2">
            <Photo image={images.idYani} ratio="1/1" sizes="(min-width: 1024px) 25vw, 50vw" className="max-w-[25rem]" />
            <div>
              <Eyebrow>Main yoga teacher</Eyebrow>
              <h2 className="t-h3 mt-4 text-ocean">Id Yani</h2>
              <p className="mt-3 text-[0.9375rem] text-ink-soft">
                Practising since 2014. “My teaching is my learning, my learning is my teaching.”
              </p>
              <TextLink href="/team" className="mt-2 text-ocean">
                Meet the team
              </TextLink>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>Drop-in classes &amp; passes</Eyebrow>
            <h2 id="passes" className="t-h2 mt-5 text-ocean">
              Not staying with us? Join a class.
            </h2>
            <table className="mt-6 w-full border-collapse text-left">
              <caption className="sr-only">Yoga class prices</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Pass</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>
                {yogaPasses.map((p) => (
                  <tr key={p.name} className="border-b border-line">
                    <th scope="row" className="py-4 font-semibold">
                      {p.name}
                    </th>
                    <td className="py-4 text-right">
                      {idr(p.idr)} <span className="block text-sm text-ink-soft">≈ €{p.eur}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="t-meta mt-4 space-y-1">
              <li>20% discount for KITAS holders.</li>
              <li>Prices are subject to 15% government and service taxes.</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={booking.yogi}>Book the Yogi package</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Ask about drop-ins
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta image={images.bowPose} title="Make space for yourself this season." />
      <MotionController />
    </>
  );
}
