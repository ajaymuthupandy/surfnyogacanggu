import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { ButtonLink } from "@/components/ui/Button";
import { Intro, PageHero, QuoteBand, ReadyCta, RelatedTiles, SectionTitle } from "@/components/ui/Blocks";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "Our Partners: Guest Offers in Canggu",
  description:
    "Exclusive offers for Surf & Yoga Canggu guests from local partners: The Canggu Studio, Stretchr assisted stretching and Gravity Stretching.",
  alternates: { canonical: "/our-partners" },
};

const partners = [
  {
    name: "The Canggu Studio",
    offer: "Unlimited 3-day pass, for retreat guests only",
    body: "Explore the studio and discover the classes you love: dance, fitness, boxing, yoga and wellness, and breathwork.",
    href: "https://momence.com/m/894703",
    cta: "See the pass",
  },
  {
    name: "Stretchr",
    offer: "3 home-service sessions for one person, 60 minutes each: IDR 890,000",
    body: "Lie down, relax, get stretched. A complete full-body stretch covering upper and lower body as well as head, neck and shoulders, with intensity adjusted to you.",
    href: "https://stretchr.com/",
    cta: "Visit Stretchr",
  },
  {
    name: "Gravity Stretching",
    offer: "Ask us about booking during your stay",
    body: "Feel your spine decompress, your body gently stretch and your mind unwind, all in one calming session.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        title="Our partners"
        intro="We collaborate with local partners who share our values, so you can explore more of Canggu with exclusive offers."
        image={images.readingWall}
        position="40% 50%"
      />

      <section className="section-y" aria-labelledby="offers">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="offers">Exclusive guest offers</SectionTitle>
            <Intro>
              <p>Show that you’re staying with us and enjoy these offers during your stay.</p>
            </Intro>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {partners.map((p, i) => (
              <li key={p.name} className="flex flex-col border border-line px-7 py-9 text-center" data-reveal="up" data-delay={i * 0.12}>
                <SectionTitle as="h3" size="row">
                  {p.name}
                </SectionTitle>
                <p className="mt-5 font-semibold text-heading">{p.offer}</p>
                <p className="t-small mt-3">{p.body}</p>
                {p.href && (
                  <div className="mt-auto pt-7">
                    <ButtonLink href={p.href} variant="outline">
                      {p.cta}
                    </ButtonLink>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <QuoteBand image={images.restorative} position="50% 40%" quote="The best souvenir you’ll take home is a better version of yourself." />

      <ReadyCta />
      <RelatedTiles keys={["packages", "location", "yoga"]} />
      <MotionController />
    </>
  );
}
