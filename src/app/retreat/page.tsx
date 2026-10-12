import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Gallery } from "@/components/media/Gallery";
import { ButtonLink } from "@/components/ui/Button";
import { Intro, PageHero, ReadyCta, RelatedTiles, RowText, SectionTitle, SplitRow } from "@/components/ui/Blocks";
import { RoomTabs, type Room } from "@/components/retreat/RoomTabs";
import { images, type Img } from "@/content/images";
import { booking } from "@/content/site";

export const metadata: Metadata = {
  title: "The Retreat: Rooms, Shala, Pool & Food in Padonan, Canggu",
  description:
    "A seven-room Balinese retreat between rice fields in Padonan, Canggu: private double, shared twin and quadruple rooms with open-air showers, a 60 m² bamboo shala, a 12-metre pool and fresh vegetarian-friendly meals.",
  alternates: { canonical: "/retreat" },
  openGraph: { images: [{ url: "/og/retreat.jpg", width: 1200, height: 630 }] },
};

const roomList: Room[] = [
  {
    id: "shared-twin",
    name: "Shared Twin Room",
    count: "3 rooms",
    body: "Feel at home in our cosy twin room, with two comfortable single beds and an en-suite bathroom with an open-air shower. If you are a solo traveller, you may be sharing with a fellow retreater.",
    image: images.roomTwin,
    details: ["Two single beds", "En-suite bathroom with open-air shower", "Great for solo travellers"],
  },
  {
    id: "private-double",
    name: "Private Double Room",
    count: "3 rooms",
    body: "A peaceful double room for you alone or with a companion, with a queen-size bed and an en-suite bathroom with an open-air shower.",
    image: images.roomDouble,
    details: ["Queen-size bed", "En-suite bathroom with open-air shower", "Single occupancy: +20% on the package price"],
  },
  {
    id: "quadruple",
    name: "Quadruple Room",
    count: "1 room",
    body: "Our spacious friends-and-family room, with one bunk bed and two single beds, opening straight onto the pool deck. It sits slightly apart from the main retreat, looking across to the shala.",
    image: images.roomQuad,
    details: ["One bunk bed and two single beds", "Opens onto the pool deck", "Views of the shala"],
  },
];

const gallery: Img[] = [images.readingWall, images.roomTwinAlt, images.towel, images.ganesha, images.diningDetail];

export default function RetreatPage() {
  return (
    <>
      <PageHero
        title="The Surf & Yoga camp"
        intro="Come to our peaceful surf and yoga camp in Bali, designed for balance and connection. Surf, move, breathe and slow down between ocean sessions and mindful practice. A caring place where you feel supported, relaxed and at home."
        image={images.poolBuddha}
        position="50% 45%"
      >
        <ButtonLink href={booking.home}>Book your stay now</ButtonLink>
      </PageHero>

      <section id="rooms" className="section-y scroll-mt-[var(--header-h)]" aria-labelledby="rooms-title">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="rooms-title">The rooms</SectionTitle>
            <Intro>
              <p>
                Get cosy in our bright guest rooms. Experience your open-top shower, the comfortable beds and the common
                lounge area. You deserve to feel at home in your new home.
              </p>
            </Intro>
          </div>
          <div className="mt-12" data-reveal="up">
            <RoomTabs rooms={roomList} />
          </div>
        </div>
      </section>

      <section className="container-x" aria-label="Around the retreat">
        <SplitRow image={images.buddhaPool} reverse position="50% 40%">
          <SectionTitle align="left" size="row">
            The Holy Camp
          </SectionTitle>
          <RowText>
            <p>
              The magical retreat is still a secret spot in Bali. The owner was a sacred healer who created this space for
              yoga retreats. Everywhere you’ll find spiritual statues, water fountains, tall trees, the most colourful
              flowers and a pond with happy fish.
            </p>
            <p>
              With seven guest rooms we keep it intimate. The architecture blends traditional Balinese and clean Western
              design: cosy rooms, white walls, elegant stone floors and spacious bathrooms with open-air showers. Here you
              spend the day in pure relaxation, with birds singing around you.
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.shalaTriangle}>
          <SectionTitle align="left" size="row">
            The shala
          </SectionTitle>
          <RowText>
            <p>
              The 60 m² bamboo shala gives you plenty of space for your daily yoga practice and workshops. Built from
              natural materials, with a green tree view, it lets you take in the beauty of nature while holding your
              postures.
            </p>
            <p>
              On the first floor of the shala is a lounging area. Relax on a sunbed by the pool, read a book in the shade,
              meet your new family, or listen to the meditative sound of the wind in the palm trees.
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.poolDeck} reverse position="50% 60%">
          <SectionTitle align="left" size="row">
            The pool
          </SectionTitle>
          <RowText>
            <p>
              Who wouldn’t want a dip in our 12-metre pool, with refreshing water after an intense yoga class? You’ll enjoy
              everything about it, including the view across the garden.
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.breakfast}>
          <SectionTitle align="left" size="row">
            The food
          </SectionTitle>
          <RowText>
            <p>
              At Surf &amp; Yoga Canggu you’ll experience many different veggie menus, freshly cooked in our kitchen with a
              lot of love. Breakfast and dinner are included in every package.
            </p>
            <p>Feel lighter, more energised and younger. Stay hydrated, too: drinking water is free all day long.</p>
          </RowText>
        </SplitRow>
      </section>

      <section className="section-y" aria-labelledby="gallery">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="gallery">Gallery</SectionTitle>
          </div>
          <div className="mx-auto mt-10 max-w-[60rem]">
            <Gallery items={gallery} />
          </div>
        </div>
      </section>

      <ReadyCta />
      <RelatedTiles keys={["location", "team", "packages"]} />
      <MotionController />
    </>
  );
}
