import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { TextLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow } from "@/components/ui/Blocks";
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
      <section className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <div className="container-x grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow>Our partners</Eyebrow>
            <h1 className="t-h1 mt-5 text-ocean">
              Good people nearby, <span className="italic text-jungle">with offers for our guests.</span>
            </h1>
          </div>
          <p className="t-lead md:col-span-4 md:col-start-9">
            We collaborate with local partners who share our values, so you can explore more of Canggu with exclusive
            offers.
          </p>
        </div>
      </section>

      <section className="section-y pt-16">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <ol className="border-t border-line lg:col-span-7">
            {partners.map((p, i) => (
              <li key={p.name} className="grid gap-4 border-b border-line py-10 md:grid-cols-[3rem_1fr]" data-reveal>
                <span className="font-serif text-sm italic text-jungle">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="t-h3 text-ocean">{p.name}</h2>
                  <p className="mt-3 font-semibold">{p.offer}</p>
                  <p className="mt-2 text-ink-soft">{p.body}</p>
                  {p.href && (
                    <TextLink href={p.href} className="mt-3 text-ocean">
                      {p.cta}
                    </TextLink>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <div className="lg:col-span-4 lg:col-start-9">
            <Photo image={images.headstand} ratio="3/4" sizes="(min-width: 1024px) 30vw, 100vw" effect="clip" />
            <p className="t-caption mt-6">“The best souvenir you’ll take home is a better version of yourself.”</p>
            <p className="t-meta mt-6">More partners coming soon.</p>
          </div>
        </div>
      </section>

      <ClosingCta image={images.loungeStatues} />
      <MotionController />
    </>
  );
}
