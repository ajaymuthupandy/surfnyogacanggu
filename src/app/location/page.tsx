import type { Metadata } from "next";
import { MapPin, Plane, Stamp } from "lucide-react";
import { MotionController } from "@/components/motion/MotionController";
import { ButtonLink } from "@/components/ui/Button";
import { InfoColumns, Intro, PageHero, ReadyCta, RelatedTiles, RowText, SectionTitle, SplitRow } from "@/components/ui/Blocks";
import { images } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Location: Padonan, Canggu, 10 Minutes from Batu Bolong",
  description:
    "Surf & Yoga Canggu is in Padonan, a quiet corner of Canggu between rice fields and family homes, about 10 minutes from Batu Bolong, Echo Beach and Pererenan and 45 minutes to an hour from Bali's airport.",
  alternates: { canonical: "/location" },
  openGraph: { images: [{ url: "/og/location.jpg", width: 1200, height: 630 }] },
};

export default function LocationPage() {
  return (
    <>
      <PageHero
        title="Location"
        intro={
          <>
            Home isn’t a place, it’s a feeling…
            <br />
            All about the Canggu area.
          </>
        }
        image={images.scooter}
        position="45% 50%"
      />

      <section className="section-y" aria-label="Introduction">
        <div className="container-x">
          <Intro className="mt-0">
            <p data-reveal="up">Fancy stepping into the secluded retreat life while keeping your city comforts?</p>
            <p data-reveal="up">
              At Surf &amp; Yoga Canggu you can enjoy the beauty of colourful nature, just a short drive from the south
              coast at Batu Bolong. The camp is about a 10-minute drive from the beaches of Canggu, where you can catch
              waves, do some shopping in hundreds of shops, relax at a beach restaurant and sip a fresh, cold coconut.
            </p>
            <p data-reveal="up">
              The retreat sits between rice fields and local families. If you’re looking to disconnect and recentre, this
              is the spot: great vibes, short distances to the best surf points and the most beautiful rice fields make
              Padonan the place to be in Bali.
            </p>
          </Intro>
        </div>
      </section>

      <section className="container-x" aria-label="The area">
        <SplitRow image={images.surfWalk} position="50% 55%">
          <SectionTitle align="left" size="row">
            The area – Canggu
          </SectionTitle>
          <RowText>
            <p>
              Surf &amp; Yoga Canggu is in Padonan, in the Batu Bolong area: a quiet corner of hip Canggu. Surrounded by
              rice fields and palm trees, it forms a crescent-shaped secret spot, the perfect getaway for everyone.
            </p>
            <p>
              Besides the quiet retreat location, you can dive into Canggu’s hustle and buzz. Find a handcrafted souvenir
              in the many shops, or grab a pick-me-up in the restaurants and bars, a short ride from camp.
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.ganesha} reverse position="50% 40%">
          <SectionTitle align="left" size="row">
            Explore nature
          </SectionTitle>
          <RowText>
            <p>
              If you want to get lost in the beauty of nature, rent a scooter or take a walk to discover the neighbourhood
              around the retreat. You’ll find typical Balinese rice fields everywhere and forget the world around you.
              Take a seat and watch the local farmers at work.
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.sunset} position="50% 60%">
          <SectionTitle align="left" size="row">
            Beaches
          </SectionTitle>
          <RowText>
            <p>
              Treat yourself to a beautiful me-time walk along Bali’s beaches: Pererenan, Echo Beach and Batu Bolong. Feel
              the warm sand and the water under your feet and connect to the essence of life.
            </p>
            <p>Here you’ll also see surfers catching the big waves. Always a little adventure to watch.</p>
          </RowText>
        </SplitRow>
      </section>

      <section className="section-y" aria-labelledby="getting-here">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="getting-here">Getting here</SectionTitle>
            <Intro>
              <p>
                Batu Bolong beach is about 10 minutes away by car or scooter, most surf breaks are within 10 minutes, and
                Ngurah Rai airport is 45 minutes to an hour by car.
              </p>
            </Intro>
          </div>
          <div className="mt-12">
            <InfoColumns
              items={[
                {
                  icon: Plane,
                  label: "Airport transfer",
                  value: "IDR 550,000 (≈ €30)",
                  note: "Private air-conditioned car. Currently free with stays of 7 nights or more.",
                },
                { icon: Stamp, label: "Visas", value: "Official Indonesian e-Visa site", href: "https://evisa.imigrasi.go.id/", note: "Check current requirements before you travel." },
                { icon: MapPin, label: "Directions", value: `WhatsApp ${site.phoneDisplay}`, href: site.whatsappHref, note: "Message us for a map pin before you arrive." },
              ]}
            />
          </div>
          <div className="mt-10 text-center">
            <ButtonLink href={site.mapsHref} variant="outline">
              Padonan on Google Maps
            </ButtonLink>
          </div>
          <p className="t-small mx-auto mt-14 max-w-[40rem] text-center" data-reveal="up">
            All together, Surf &amp; Yoga Canggu is a place where you can kick back and let yourself live just as you like.
          </p>
        </div>
      </section>

      <ReadyCta />
      <RelatedTiles keys={["retreat", "team", "faqs"]} />
      <MotionController />
    </>
  );
}
