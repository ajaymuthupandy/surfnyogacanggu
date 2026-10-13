import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, AtSign, Flower2, Mail, Phone, Plane, Tag, type LucideIcon } from "lucide-react";
import { MotionController } from "@/components/motion/MotionController";
import { ButtonLink } from "@/components/ui/Button";
import { InfoColumns, Intro, Marquee, PageHero, PhotoBand, SectionTitle, Tiles } from "@/components/ui/Blocks";
import { SplitWords } from "@/components/motion/SplitWords";
import { images } from "@/content/images";
import { pageTiles, site, socials, type Offer } from "@/content/site";
import { getActiveOffers } from "@/lib/cached";

export const metadata: Metadata = {
  title: { absolute: "Surf Camp & Yoga Retreat in Canggu, Bali | Surf & Yoga Canggu" },
  description:
    "Seven rooms between rice fields in Padonan, Canggu. 1:1 surf coaching with video analysis, two yoga classes a day, a 12-metre pool, and breakfast and dinner included.",
  alternates: { canonical: "/" },
};

const offerIcons: Record<Offer["kind"], LucideIcon> = { transfer: Plane, wellness: Flower2, discount: Tag };

const instagram = [images.surfShaka, images.crowPose, images.poolDeck, images.surfFirstWave, images.malaMaking, images.buddhaPool];

export default async function Home() {
  const offers = await getActiveOffers();
  const badge = offers.find((o) => o.badge)?.badge;
  const instagramHref = socials.find((s) => s.label === "Instagram")!.href;

  return (
    <>
      <PageHero
        tall
        title="Surf camp and yoga retreat Canggu Bali"
        introUpper
        intro="Escape the noise without missing the vibe. Nestled in a peaceful corner just minutes from Canggu’s vibrant scene, our Surf & Yoga camp is a tropical home for mindful travellers, surf lovers and community seekers."
        image={images.shalaStanding}
        position="60% 40%"
      >
        <ButtonLink href="/packages" variant="white">
          Take me there
        </ButtonLink>
      </PageHero>

      <section className="section-y" aria-labelledby="welcome">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="welcome">All inclusive surf &amp; yoga camp in Canggu Bali</SectionTitle>
            <Intro>
              <p>
                With just 7 cozy rooms (private double, shared twin or quadruple), we keep it intimate, soulful and
                relaxed. Whether you’re diving into waves or diving deep into yourself, our space is designed to support
                your journey.
              </p>
            </Intro>
          </div>
          <div className="mt-12">
            <Tiles size="large" tiles={[pageTiles.surf, { ...pageTiles.yoga, image: images.crowPose, position: "50% 45%" }]} />
            <Tiles className="mt-2.5" tiles={[pageTiles.packages, pageTiles.retreat, pageTiles.location, pageTiles.faqs]} />
          </div>
        </div>
      </section>

      <Marquee words={["Surf", "Yoga", "Community", "Canggu", "Bali"]} />

      <section className="section-y" aria-labelledby="ready">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div data-reveal="up">
            <p className="flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-sea-deep">
              Book your experience
              <span aria-hidden className="h-px w-8 bg-lagoon" />
            </p>
            <SectionTitle id="ready" align="left" className="mt-4">
              Ready to book your surf camp &amp; yoga retreat?
            </SectionTitle>
            <p className="mt-6 max-w-[30rem]">Just click through our easy step-by-step booking system and make it happen.</p>
            {offers.length > 0 && (
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {offers.map((o) => {
                  const Icon = offerIcons[o.kind];
                  return (
                    <li key={o.title} className="flex items-start gap-4 py-4">
                      <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-foam text-deep">
                        <Icon className="size-5" strokeWidth={1.6} />
                      </span>
                      <div>
                        <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-deep">{o.title}</p>
                        {o.detail && <p className="mt-0.5 text-[0.875rem] leading-snug">{o.detail}</p>}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
            <div className="mt-8">
              <ButtonLink href="/packages">
                See our packages
                <ArrowRight aria-hidden className="size-4" strokeWidth={2} />
              </ButtonLink>
            </div>
          </div>
          <div data-reveal="wipe-right" className="relative aspect-[4/5] overflow-hidden bg-mist sm:aspect-[4/3] lg:aspect-[5/6]">
            <Image
              src={images.surfWalk.src}
              alt={images.surfWalk.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: images.surfWalk.position }}
            />
            {badge && (
              <p className="absolute right-4 top-4 inline-flex items-center gap-2 bg-deep px-4 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_6px_18px_rgb(0_0_0/0.18)]">
                <Tag aria-hidden className="size-4" strokeWidth={1.8} />
                {badge}
              </p>
            )}
          </div>
        </div>
      </section>

      <PhotoBand image={images.kitchenTeam} position="50% 35%" label="Our team">
        <div className="mx-auto max-w-[44rem]" data-reveal="up">
          <h2 data-split className="t-title t-section text-white">
            <SplitWords>Some of the friendly faces you will meet</SplitWords>
          </h2>
          <p className="mt-5 text-white/95">
            Our team is made up of different nationalities from many walks of life, which makes our camp vibe the most
            colourful one.
          </p>
          <div className="mt-8">
            <ButtonLink href="/team" variant="outline-white">
              Meet the team
            </ButtonLink>
          </div>
        </div>
      </PhotoBand>

      <section className="section-y" aria-labelledby="instagram">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="instagram">Find us on Instagram</SectionTitle>
          </div>
          <ul className="mt-10 grid grid-cols-3 gap-1.5 md:grid-cols-6">
            {instagram.map((img, i) => (
              <li key={img.src} data-reveal="zoom" data-delay={i * 0.08}>
                <a href={instagramHref} target="_blank" rel="noopener" className="group relative block aspect-square overflow-hidden bg-mist">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 768px) 16vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: img.position }}
                  />
                  <span aria-hidden className="absolute inset-0 bg-deep/0 transition-colors duration-300 group-hover:bg-deep/25" />
                  <span className="sr-only"> (Instagram, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-center">
            <ButtonLink href={instagramHref} variant="outline">
              Follow {site.instagramHandle}
            </ButtonLink>
          </div>
        </div>
      </section>

      <div aria-hidden className="relative h-[clamp(6.5rem,12vw,11rem)] overflow-hidden bg-mist" data-reveal="wipe-right">
        <Image src={images.oceanRocks.src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: images.oceanRocks.position }} />
      </div>

      <section className="bg-sand py-12 md:py-14" aria-labelledby="get-in-touch">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="get-in-touch" tone="slate">
              Get in touch
            </SectionTitle>
            <Intro>
              <p>Have any questions you would like to ask us? Get in touch!</p>
            </Intro>
          </div>
          <div className="mx-auto mt-8 max-w-[62rem]">
            <InfoColumns
              divided
              tone="slate"
              items={[
                { icon: Phone, label: "WhatsApp", value: site.phoneDisplay, href: site.whatsappHref },
                { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
                { icon: AtSign, label: "Instagram", value: site.instagramHandle, href: instagramHref },
              ]}
            />
          </div>
        </div>
      </section>

      <MotionController />
    </>
  );
}
