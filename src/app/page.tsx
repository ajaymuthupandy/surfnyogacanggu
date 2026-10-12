import type { Metadata } from "next";
import Link from "next/link";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow } from "@/components/ui/Blocks";
import { Accordion } from "@/components/ui/Accordion";
import { images } from "@/content/images";
import { featuredFaqs } from "@/content/faqs";
import { packages, idr, eur } from "@/content/packages";
import { site } from "@/content/site";
import { getActiveOffers } from "@/lib/cached";

export const metadata: Metadata = {
  title: { absolute: "Surf Camp & Yoga Retreat in Canggu, Bali | Surf & Yoga Canggu" },
  description:
    "Seven rooms between rice fields in Padonan, Canggu. 1:1 surf coaching with video analysis, two yoga classes a day, a 12-metre pool, and breakfast and dinner included.",
  alternates: { canonical: "/" },
};

const surfIncluded = [
  "Coaching with an ISA-certified coach",
  "Transfers to and from the beach by car or scooter",
  "All surf equipment and a rash vest",
  "Surfboard insurance",
  "Video analysis and surf theory after sessions",
];

export default async function Home() {
  const offers = await getActiveOffers();
  const from7 = packages.map((p) => ({ ...p, from: p.prices[7].quad }));

  return (
    <>
      {/* A. Hero ------------------------------------------------------------ */}
      <section className="relative pt-[var(--header-h)]">
        <div className="container-x grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:gap-0 lg:pb-20 lg:pt-16">
          <div className="relative z-10 flex flex-col lg:col-span-6 lg:pr-10 xl:col-span-6">
            <p className="t-eyebrow hero-in text-jungle [animation-delay:60ms]">Surf camp &amp; yoga retreat · Padonan, Canggu</p>
            <h1 className="t-display hero-in mt-6 text-ocean [animation-delay:140ms]">
              Surf in the morning.
              <span className="block italic text-jungle [font-variation-settings:'opsz'_144]">Slow down</span>
              by evening.
            </h1>
            <p className="t-lead hero-in measure mt-8 [animation-delay:260ms]">
              Seven rooms tucked between rice fields and family homes, ten minutes from the beaches of Canggu. Surf
              coaching with video analysis, yoga twice a day, and breakfast and dinner at one long table.
            </p>
            <div className="hero-in mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 [animation-delay:340ms]">
              <ButtonLink href="/packages">Explore packages</ButtonLink>
              <TextLink href="/retreat" className="text-ocean">
                See the retreat
              </TextLink>
            </div>

            <dl className="hero-in mt-auto grid grid-cols-3 gap-4 border-t border-line pt-6 [animation-delay:420ms] max-lg:mt-12">
              {[
                ["7", "rooms, kept intimate"],
                ["10 min", "to the nearest breaks"],
                ["3–13", "night packages"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="block font-serif text-[1.75rem] leading-none text-ocean [font-variation-settings:'opsz'_48]">{n}</span>
                    <span className="mt-2 block text-[0.8125rem] leading-snug text-ink-soft">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:col-span-6 lg:-mr-[var(--gutter)] lg:-mt-16">
            <div className="hero-photo relative">
              <Photo
                image={images.surfWalk}
                ratio="4/5"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                className="lg:[&>div]:!aspect-auto lg:[&>div]:h-[calc(100svh-var(--header-h))] lg:[&>div]:max-h-[60rem] lg:[&>div]:min-h-[36rem]"
              />
            </div>
            <div className="absolute -bottom-10 -left-3 hidden w-[42%] shadow-[0_24px_60px_-20px_rgb(15_42_51/0.45)] sm:block lg:-bottom-14 lg:-left-14 lg:w-[38%]">
              <Photo image={images.poolAerial} ratio="4/3" sizes="(min-width: 1024px) 22vw, 44vw" position="40% 50%" />
            </div>
          </div>
        </div>
      </section>

      {/* B. Introduction ---------------------------------------------------- */}
      <section className="section-y">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-8" data-reveal>
            <Eyebrow>All-inclusive, all year</Eyebrow>
            <p className="t-h2 mt-6 text-ocean">
              Escape the noise without missing the vibe. A tropical home for mindful travellers, surf lovers and
              anyone looking for their people.
            </p>
          </div>
          <div className="grid gap-10 md:col-span-12 md:grid-cols-12">
            <Photo
              image={images.towel}
              ratio="4/5"
              sizes="(min-width: 768px) 25vw, 60vw"
              className="max-md:w-3/5 md:col-span-3"
              effect="clip"
            />
            <div className="prose-body measure text-ink-soft md:col-span-5 md:col-start-7 md:self-end" data-reveal>
              <p>
                We keep it to seven rooms (private, shared twin and a quadruple) so the camp stays soulful and relaxed.
                Days start in the bamboo shala or in the water, and end around the pool or the dinner table.
              </p>
              <p>
                Whether you’re diving into waves or diving deep into yourself, the space is designed to support your
                journey, with the hustle of Canggu a short scooter ride away when you want it.
              </p>
              <TextLink href="/team" className="text-ocean">
                Meet the people who run it
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* C. Surf ------------------------------------------------------------ */}
      <section className="section-y border-t border-line bg-paper" aria-labelledby="home-surf">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Photo image={images.surfPopup} ratio="3/2" sizes="(min-width: 1024px) 56vw, 100vw" effect="clip" zoom caption="Pop-up practice on the sand before the first paddle out." />
            <div className="mt-10 grid grid-cols-2 gap-4 md:gap-6">
              <Photo image={images.surfWhitewater} ratio="4/3" sizes="(min-width: 1024px) 28vw, 50vw" effect="clip" />
              <Photo image={images.balanceBoard} ratio="4/3" sizes="(min-width: 1024px) 28vw, 50vw" effect="clip" />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-6">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <Eyebrow>Surf</Eyebrow>
              <h2 id="home-surf" className="t-h2 mt-5 text-ocean" data-reveal>
                Your own coach, and the footage to prove it.
              </h2>
              <p className="mt-6 text-ink-soft" data-reveal>
                Lessons are one-to-one, so you never wait for anyone to catch up. Each session builds on the last, and
                afterwards your coach goes through the video with you: what worked, what to try next. Most of the breaks
                are within ten minutes of camp.
              </p>
              <h3 className="t-eyebrow mt-9 text-ink-soft">Included in surf packages</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line text-[0.9375rem]">
                {surfIncluded.map((s) => (
                  <li key={s} className="py-3">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/surf" variant="secondary">
                  The surf programme
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Yoga ------------------------------------------------------------ */}
      <section className="section-y bg-sand-soft/60" aria-labelledby="home-yoga">
        <div className="container-x">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <Eyebrow>Yoga</Eyebrow>
              <h2 id="home-yoga" className="t-h2 mt-5 text-ocean" data-reveal>
                A bamboo shala on the lawn, palms overhead, rice fields next door.
              </h2>
            </div>
            <div className="text-ink-soft md:col-span-5 md:col-start-8 md:self-end" data-reveal>
              <p>
                Energise in the morning class, go deeper in the afternoon workshops, and stretch it all out in the
                evening. Mats, blocks, bolsters and straps are provided.
              </p>
              <TextLink href="/yoga" className="mt-4 text-ocean">
                Classes and weekly schedule
              </TextLink>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-12 gap-4 md:mt-20 md:gap-6">
            <Photo image={images.morningClass} ratio="16/10" sizes="(min-width: 768px) 58vw, 100vw" className="col-span-12 md:col-span-7" effect="clip" />
            <div className="col-span-6 md:col-span-3 md:mt-24">
              <Photo image={images.crowPose} ratio="3/4" sizes="(min-width: 768px) 25vw, 50vw" effect="clip" />
            </div>
            <div className="col-span-6 md:col-span-2 md:mt-48">
              <Photo image={images.malaMaking} ratio="2/3" sizes="(min-width: 768px) 17vw, 50vw" effect="clip" caption="Mala making, Monday 5pm." />
            </div>
          </div>

          <figure className="mx-auto mt-20 max-w-3xl text-center md:mt-28" data-reveal>
            <blockquote className="t-h3 italic text-ocean [font-variation-settings:'opsz'_72]">
              “Yoga is the journey of the self, through the self, to the self.”
            </blockquote>
            <figcaption className="t-meta mt-4">The Bhagavad Gita</figcaption>
          </figure>
        </div>
      </section>

      {/* E. The retreat: full-bleed moment ----------------------------------- */}
      <section aria-labelledby="home-retreat" className="relative">
        <Photo image={images.poolBuddha} ratio="21/9" sizes="100vw" effect="parallax" className="[&>div]:max-md:!aspect-[4/5]" position="50% 40%" />
        <div className="container-x relative -mt-24 md:-mt-40">
          <div className="on-dark max-w-xl bg-ocean p-8 text-ivory md:p-12" data-reveal>
            <Eyebrow tone="lagoon">The retreat</Eyebrow>
            <h2 id="home-retreat" className="t-h2 mt-5">Statues, fountains and a pond with happy fish.</h2>
            <p className="mt-5 text-ivory/80">
              The retreat was built by a healer as a space for yoga. Today it pairs Balinese stonework with clean white
              rooms, a 60 m² shala and a 12-metre pool across the garden.
            </p>
            <div className="mt-8">
              <ButtonLink href="/retreat" variant="light">
                Rooms &amp; facilities
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* F. Rooms ----------------------------------------------------------- */}
      <section className="section-y" aria-labelledby="home-rooms">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="home-rooms" className="t-h3 max-w-md text-ocean">
              Three ways to stay, each with an en-suite and an open-air shower.
            </h2>
            <TextLink href="/retreat#rooms" className="text-ocean">
              Compare rooms
            </TextLink>
          </div>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            {[
              { img: images.roomDouble, name: "Private Double", meta: "Queen bed · 3 rooms", ratio: "4/5" },
              { img: images.roomTwin, name: "Shared Twin", meta: "Two single beds · 3 rooms", ratio: "4/5" },
              { img: images.towel, name: "Quadruple", meta: "Bunk + two singles · 1 room", ratio: "4/5" },
            ].map((r, i) => (
              <li key={r.name} className={`group ${i === 1 ? "md:mt-16" : ""}`}>
                <Link href="/retreat#rooms" className="block">
                  <Photo image={r.img} ratio={r.ratio} sizes="(min-width: 768px) 31vw, 100vw" zoom effect="clip" className="max-md:[&_div[style]]:!aspect-[4/3]" />
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <h3 className="t-h4 group-hover:text-ocean">{r.name}</h3>
                    <p className="t-meta">{r.meta}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* G. Packages -------------------------------------------------------- */}
      <section className="on-dark section-y bg-ocean text-ivory" aria-labelledby="home-packages">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow tone="lagoon">Packages</Eyebrow>
            <h2 id="home-packages" className="t-h2 mt-5" data-reveal>
              Pick your balance of surf and yoga.
            </h2>
            <p className="mt-6 text-ivory/75" data-reveal>
              Every package includes your room, breakfast and dinner, the ice bath and unlimited Balian spring water,
              tea and coffee. Stays run from 3 to 13 nights.
            </p>
            {offers.length > 0 && (
              <div className="mt-10 border-l-2 border-lagoon pl-5" data-reveal>
                <h3 className="t-eyebrow text-lagoon">Current offers</h3>
                <ul className="mt-3 space-y-2 text-[0.9375rem]">
                  {offers.map((o) => (
                    <li key={o.title}>
                      <span className="font-semibold">{o.title}.</span> <span className="text-ivory/75">{o.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ul className="border-t border-line-dark">
              {from7.map((p) => (
                <li key={p.key} className="group border-b border-line-dark" data-reveal>
                  <Link href={`/packages#${p.key}`} className="grid gap-4 py-8 md:grid-cols-[1fr_auto] md:items-end md:gap-10">
                    <div>
                      <p className="font-serif text-sm italic text-lagoon">{p.tagline}</p>
                      <h3 className="mt-2 font-serif text-[2.25rem] leading-none [font-variation-settings:'opsz'_72]">
                        {p.name}
                        <span aria-hidden className="ml-3 inline-block translate-y-[-0.15em] text-lg text-ivory/40 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:text-lagoon">
                          →
                        </span>
                      </h3>
                      <p className="mt-3 max-w-md text-[0.9375rem] text-ivory/75">{p.summary}</p>
                    </div>
                    <p className="md:text-right">
                      <span className="block text-xs uppercase tracking-[0.14em] text-ivory/70">7 nights from</span>
                      <span className="mt-1 block text-xl font-semibold">{idr(p.from.idr)}</span>
                      <span className="block text-sm text-ivory/60">{eur(p.from.eur)} · quadruple room</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/packages" variant="light">
                Compare all packages
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* H. Location -------------------------------------------------------- */}
      <section className="section-y" aria-labelledby="home-location">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="grid grid-cols-5 gap-4 md:col-span-6">
            <Photo image={images.sunset} ratio="2/3" sizes="(min-width: 768px) 30vw, 60vw" className="col-span-3" effect="clip" />
            <Photo image={images.scooter} ratio="3/4" sizes="(min-width: 768px) 20vw, 40vw" className="col-span-2 mt-20" effect="clip" position="30% 50%" />
          </div>
          <div className="md:col-span-5 md:col-start-8 md:self-center">
            <Eyebrow>Location</Eyebrow>
            <h2 id="home-location" className="t-h2 mt-5 text-ocean" data-reveal>
              A quiet corner of Canggu.
            </h2>
            <p className="mt-6 text-ink-soft" data-reveal>
              Padonan sits between rice fields and palm trees, away from the traffic but a short drive from Batu Bolong,
              Echo Beach and Pererenan, where you’ll find the surf, the shops, the beach bars and the sunsets.
            </p>
            <dl className="mt-8 divide-y divide-line border-y border-line text-[0.9375rem]">
              {[
                ["Batu Bolong beach", "about 10 min by car or scooter"],
                ["Most surf breaks", "within 10 min"],
                ["Ngurah Rai airport", "45 min to 1 hr"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3">
                  <dt className="font-medium">{k}</dt>
                  <dd className="text-right text-ink-soft">{v}</dd>
                </div>
              ))}
            </dl>
            <TextLink href="/location" className="mt-6 text-ocean">
              Getting here &amp; the area
            </TextLink>
          </div>
        </div>
      </section>

      {/* I. People ---------------------------------------------------------- */}
      <section className="section-y border-t border-line bg-paper" aria-labelledby="home-team">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The people</Eyebrow>
            <h2 id="home-team" className="t-h2 mt-5 text-ocean" data-reveal>
              Some of the friendly faces you’ll meet.
            </h2>
            <p className="mt-6 text-ink-soft" data-reveal>
              Our team comes from different countries and many walks of life, which keeps the camp vibe colourful. Behind
              the scenes, Wayan, Kadek, Tiny and Rindho cook, clean and make everyone feel at home.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6">
              <TextLink href="/team" className="text-ocean">
                Meet the team
              </TextLink>
              <TextLink href="https://www.instagram.com/surfnyogaretreats/" className="text-ocean">
                {site.instagramHandle}
              </TextLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Photo image={images.kitchenTeam} ratio="16/10" sizes="(min-width: 1024px) 64vw, 100vw" effect="clip" caption="The kitchen and housekeeping team." />
          </div>
          <div className="grid grid-cols-3 gap-4 md:gap-6 lg:col-span-12">
            <Photo image={images.dinnerCheers} ratio="4/3" sizes="33vw" effect="clip" />
            <Photo image={images.gazebo} ratio="4/3" sizes="33vw" effect="clip" />
            <Photo image={images.breakfast} ratio="4/3" sizes="33vw" effect="clip" />
          </div>
        </div>
      </section>

      {/* J. FAQs ------------------------------------------------------------ */}
      <section className="section-y" aria-labelledby="home-faqs">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Good to know</Eyebrow>
            <h2 id="home-faqs" className="t-h2 mt-5 text-ocean">
              Questions, answered.
            </h2>
            <TextLink href="/faqs" className="mt-6 text-ocean">
              All FAQs
            </TextLink>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Accordion items={featuredFaqs} />
          </div>
        </div>
      </section>

      <ClosingCta image={images.surfShaka} />
      <MotionController />
    </>
  );
}
