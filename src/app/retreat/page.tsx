import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { Gallery } from "@/components/media/Gallery";
import { ButtonLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow, PageHero } from "@/components/ui/Blocks";
import { images, type Img } from "@/content/images";
import { booking } from "@/content/site";

export const metadata: Metadata = {
  title: "The Retreat: Rooms, Shala, Pool & Food in Padonan, Canggu",
  description:
    "A seven-room Balinese retreat between rice fields in Padonan, Canggu: private double, shared twin and quadruple rooms with open-air showers, a 60 m² bamboo shala, a 12-metre pool and fresh vegetarian-friendly meals.",
  alternates: { canonical: "/retreat" },
  openGraph: { images: [{ url: "/og/retreat.jpg", width: 1200, height: 630 }] },
};

type Room = { id: string; name: string; count: string; body: string; images: [Img, Img]; details: string[] };

const roomList: Room[] = [
  {
    id: "private-double",
    name: "Private Double",
    count: "3 rooms",
    body: "A peaceful double room for you alone or with a companion, with a queen-size bed and an en-suite bathroom with an open-air shower.",
    images: [images.roomDouble, images.roomDoubleDetail],
    details: ["Queen-size bed", "En-suite, open-air shower", "Single occupancy: +20% on package price"],
  },
  {
    id: "shared-twin",
    name: "Shared Twin",
    count: "3 rooms",
    body: "Two comfortable single beds and an en-suite bathroom with an open-air shower. If you’re travelling solo, you may share with a fellow retreater.",
    images: [images.roomTwin, images.bathroom],
    details: ["Two single beds", "En-suite, open-air shower", "Great for solo travellers"],
  },
  {
    id: "quadruple",
    name: "Quadruple",
    count: "1 room",
    body: "Our spacious friends-and-family room, with one bunk bed and two single beds, opening straight onto the pool deck. The block sits slightly apart from the main retreat, looking across to the shala.",
    images: [images.towel, images.poolDeck],
    details: ["One bunk bed + two singles", "Opens onto the pool deck", "Views of the shala"],
  },
];

const gallery: Img[] = [
  images.poolAerial,
  images.diningSet,
  images.gazebo,
  images.loungeStatues,
  images.readingWall,
  images.ganesha,
  images.gardenTable,
  images.stoneStatue,
  images.positivity,
  images.dinnerCheers,
  images.shalaStanding,
  images.diningDetail,
];

export default function RetreatPage() {
  return (
    <>
      <PageHero
        eyebrow="The retreat"
        title={
          <>
            Balance, connection, <span className="italic text-jungle">and time to slow down.</span>
          </>
        }
        intro="A peaceful surf and yoga camp designed for slowing down between ocean sessions and mindful practice. A caring place where you feel supported, relaxed and at home."
        image={images.poolBuddha}
      >
        <ButtonLink href={booking.home}>Book your stay</ButtonLink>
      </PageHero>

      {/* Story */}
      <section className="section-y" aria-labelledby="story">
        <div className="container-x grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <Eyebrow>The Holy Camp</Eyebrow>
            <h2 id="story" className="t-h2 mt-5 text-ocean" data-reveal>
              Still a secret spot in Bali.
            </h2>
            <div className="prose-body mt-6 text-ink-soft md:pr-8" data-reveal>
              <p>
                The owner was a sacred healer who created this space for yoga retreats. Everywhere you’ll find spiritual
                statues, water fountains, tall trees, colourful flowers and a pond with happy fish.
              </p>
              <p>
                The architecture blends traditional Balinese and clean Western design: cosy rooms, white walls, elegant
                stone floors and spacious bathrooms with open-air showers. Days pass in pure relaxation, with birds
                singing around you.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-5 md:col-start-8">
            <Photo image={images.templeShrine} ratio="2/3" sizes="(min-width: 768px) 20vw, 50vw" effect="clip" />
            <Photo image={images.buddhaPool} ratio="2/3" sizes="(min-width: 768px) 20vw, 50vw" effect="clip" className="mt-16" />
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="section-y scroll-mt-[var(--header-h)] border-t border-line bg-paper" aria-labelledby="rooms-title">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <Eyebrow>The rooms</Eyebrow>
              <h2 id="rooms-title" className="t-h2 mt-5 text-ocean">
                Bright rooms, comfortable beds, the sky above your shower.
              </h2>
            </div>
            <p className="text-ink-soft md:col-span-5 md:col-start-8 md:self-end">
              Seven rooms in three types, plus a common lounge area. You deserve to feel at home in your new home.
            </p>
          </div>

          <div className="mt-16 space-y-20 md:space-y-28">
            {roomList.map((room, i) => (
              <article key={room.id} id={room.id} className="grid scroll-mt-[calc(var(--header-h)+2rem)] gap-8 md:grid-cols-12 md:gap-6" aria-labelledby={`${room.id}-h`}>
                <div className={`grid grid-cols-5 gap-4 md:col-span-7 ${i % 2 ? "md:order-2 md:col-start-6" : ""}`}>
                  <Photo image={room.images[0]} ratio="4/3" sizes="(min-width: 768px) 40vw, 100vw" className="col-span-5 md:col-span-4" effect="clip" zoom />
                  <Photo image={room.images[1]} ratio="3/4" sizes="(min-width: 768px) 12vw, 30vw" className="hidden md:col-span-1 md:mt-auto md:block md:translate-y-10" effect="clip" />
                </div>
                <div className={`md:col-span-4 md:self-center ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                  <p className="font-serif text-sm italic text-jungle">{room.count}</p>
                  <h3 id={`${room.id}-h`} className="t-h3 mt-2 text-ocean">
                    {room.name}
                  </h3>
                  <p className="mt-4 text-ink-soft">{room.body}</p>
                  <ul className="mt-6 divide-y divide-line border-y border-line text-[0.9375rem]">
                    {room.details.map((d) => (
                      <li key={d} className="py-3">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shala + pool: dark band */}
      <section className="on-dark bg-ocean-deep text-ivory" aria-labelledby="shala-pool">
        <div className="container-x section-y grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow tone="lagoon">The shala</Eyebrow>
            <h2 id="shala-pool" className="t-h2 mt-5" data-reveal>
              60 m² of bamboo, with a lounge upstairs.
            </h2>
            <p className="mt-6 text-ivory/80" data-reveal>
              The shala has room for your daily practice and workshops, built from natural materials with a green tree
              view. On the first floor is a lounging area: relax on a sunbed by the pool, read in the shade, meet your new
              family, or listen to the wind in the palms.
            </p>
            <Photo image={images.shalaLounge} ratio="4/5" sizes="(min-width: 1024px) 34vw, 100vw" className="mt-10" effect="clip" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-40">
            <Photo image={images.poolDeck} ratio="4/5" sizes="(min-width: 1024px) 40vw, 100vw" effect="clip" />
            <p className="t-eyebrow mt-10 text-lagoon">The pool</p>
            <h3 className="t-h3 mt-3" data-reveal>
              Twelve metres of cool water after an intense class.
            </h3>
            <p className="mt-4 text-ivory/80" data-reveal>
              Who wouldn’t want a dip after yoga? You’ll enjoy everything about the pool, including its view across the
              garden.
            </p>
          </div>
        </div>
      </section>

      {/* Food */}
      <section className="section-y" aria-labelledby="food">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Photo image={images.diningShared} ratio="3/2" sizes="(min-width: 768px) 56vw, 100vw" effect="clip" />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <Eyebrow>The food</Eyebrow>
            <h2 id="food" className="t-h2 mt-5 text-ocean" data-reveal>
              Cooked here, with a lot of love.
            </h2>
            <p className="mt-6 text-ink-soft" data-reveal>
              Expect many different veggie menus, freshly cooked in our kitchen. Breakfast and dinner are included in
              every package, and drinking water is free all day.
            </p>
            <Photo image={images.breakfast} ratio="4/3" sizes="(min-width: 768px) 30vw, 100vw" className="mt-8" effect="clip" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-y border-t border-line pt-16" aria-labelledby="gallery">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="gallery" className="t-h2 text-ocean">
              Around the retreat
            </h2>
            <p className="t-meta">Select a photo to enlarge it.</p>
          </div>
          <Gallery items={gallery} />
        </div>
      </section>

      <ClosingCta image={images.poolAerial} title="Come and stay a while." />
      <MotionController />
    </>
  );
}
