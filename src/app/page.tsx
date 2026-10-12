import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow } from "@/components/ui/Blocks";
import { Accordion } from "@/components/ui/Accordion";
import { images } from "@/content/images";
import { featuredFaqs } from "@/content/faqs";
import { packages, idr, eur } from "@/content/packages";
import { site } from "@/content/site";
import { team } from "@/content/team";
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
        <div className="container-x grid gap-10 pb-14 pt-8 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-12 lg:gap-0 lg:pb-12 lg:pt-10">
          <div className="relative z-10 flex flex-col lg:col-span-6 lg:pr-12 xl:col-span-6">
            <p className="t-eyebrow hero-in text-jungle [animation-delay:60ms]">Surf camp &amp; yoga retreat · Padonan, Canggu</p>
            <h1 className="t-display hero-in mt-6 text-ocean [animation-delay:140ms]">
              Surf in the morning.
              <span className="block italic text-jungle [font-variation-settings:'opsz'_144]">Slow down</span>
              by evening.
            </h1>
            <p className="t-lead hero-in measure mt-6 [animation-delay:260ms]">
              Seven rooms tucked between rice fields and family homes, ten minutes from the beaches of Canggu. Surf
              coaching with video analysis, yoga twice a day, and breakfast and dinner at one long table.
            </p>
            <div className="hero-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 [animation-delay:340ms]">
              <ButtonLink href="/packages">Explore packages</ButtonLink>
              <TextLink href="/retreat" className="text-ocean">
                See the retreat
              </TextLink>
            </div>

            <dl className="hero-in mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6 [animation-delay:420ms] lg:mt-auto">
              {[
                ["7", "rooms"],
                ["10 min", "to the surf"],
                ["3–13", "nights"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd>
                    <span className="block font-serif text-[1.75rem] leading-none text-ocean [font-variation-settings:'opsz'_48]">{n}</span>
                    <span className="mt-2 block text-[0.875rem] leading-snug text-ink-soft">{l}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Phones see the photo first; the inset stays inside the photo column so it never crosses the gutter. */}
          <div className="relative max-lg:order-first lg:col-span-6 lg:-mr-[var(--gutter)] lg:-mt-10">
            <div className="hero-photo relative">
              <Photo
                image={images.surfWalk}
                ratio={{ base: "4/3", lg: "auto" }}
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                frameClassName="lg:h-[calc(100svh-var(--header-h))] lg:max-h-[56rem] lg:min-h-[34rem]"
              />
            </div>
            <div className="absolute bottom-6 left-6 hidden w-[36%] shadow-[0_24px_60px_-20px_rgb(15_42_51/0.55)] ring-4 ring-ivory sm:block lg:bottom-10 lg:left-10 lg:w-[34%]">
              <Photo image={images.poolAerial} ratio="4/3" sizes="(min-width: 1024px) 18vw, 36vw" position="40% 50%" />
            </div>
          </div>
        </div>
      </section>

      {/* B. Introduction ---------------------------------------------------- */}
      <section className="section-y">
        <div className="container-x">
          <div className="max-w-[54rem]" data-reveal>
            <Eyebrow>All-inclusive, all year</Eyebrow>
            <p className="t-h2 mt-6 text-ocean">
              Escape the noise without missing the vibe. A tropical home for mindful travellers, surf lovers and
              anyone looking for their people.
            </p>
          </div>
          {/* Side by side only from lg: at tablet width a half-column photo left a void beside the copy.
              The copy sits on the photo's bottom edge, a shared baseline instead of a floating block. */}
          <div className="mt-[var(--stack-y)] grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-6">
            <Photo
              image={images.diningShared}
              ratio="3/2"
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="lg:col-span-7"
              effect="clip"
            />
            <div className="prose-body measure text-ink-soft lg:col-span-4 lg:col-start-9" data-reveal>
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
            <Photo image={images.surfWhitewater} ratio="3/2" sizes="(min-width: 1024px) 56vw, 100vw" effect="clip" zoom caption="Into the whitewater, with your coach right beside you." />
            <div className="frame-gap mt-10 grid grid-cols-2" data-clip-group>
              <Photo image={images.balanceBoard} ratio="4/3" sizes="(min-width: 1024px) 28vw, 50vw" effect="clip" />
              <Photo image={images.surfRack} ratio="4/3" sizes="(min-width: 1024px) 28vw, 50vw" effect="clip" position="50% 40%" />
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

          {/* Editorial cluster: one wide class photo and two portraits, all sharing a bottom edge.
              From lg the portraits step down in size, so the tops form a deliberate staircase;
              below lg the class photo leads and the portraits pair up at equal height. */}
          <figure className="mt-[var(--stack-y)]" data-clip-group>
            <div className="frame-gap grid grid-cols-2 lg:grid-cols-12 lg:items-end">
              <Photo image={images.morningClass} ratio="16/10" sizes="(min-width: 1024px) 56vw, 100vw" className="col-span-2 lg:col-span-7" effect="clip" />
              <Photo image={images.crowPose} ratio={{ base: "4/5", lg: "3/4" }} sizes="(min-width: 1024px) 24vw, 50vw" className="lg:col-span-3" effect="clip" />
              <Photo image={images.malaMaking} ratio={{ base: "4/5", lg: "3/4" }} sizes="(min-width: 1024px) 16vw, 50vw" className="lg:col-span-2" effect="clip" />
            </div>
            <figcaption className="t-caption mt-3 text-right">Mala making, Monday 5pm.</figcaption>
          </figure>

          <figure className="mx-auto mt-20 max-w-3xl text-center md:mt-28" data-reveal>
            <blockquote className="t-h3 quote-balance mx-auto max-w-[30ch] italic text-ocean [font-variation-settings:'opsz'_72]">
              “Yoga is the journey of the self, through the self, to the self.”
            </blockquote>
            <figcaption className="t-meta mt-4">The Bhagavad Gita</figcaption>
          </figure>
        </div>
      </section>

      {/* E. The retreat: full-bleed moment ----------------------------------- */}
      {/* The card sits inside the photo on large screens (no overhang, no empty corner beside it). */}
      <section aria-labelledby="home-retreat" className="relative">
        <Photo image={images.loungeStatues} ratio={{ base: "4/3", lg: "21/9" }} sizes="100vw" effect="parallax" position="35% 50%" />
        <div className="container-x relative -mt-20 lg:absolute lg:inset-x-0 lg:bottom-12 lg:mt-0">
          <div className="on-dark max-w-xl bg-ocean p-8 text-ivory md:p-12 lg:ml-auto" data-reveal>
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
            <div className="max-w-2xl">
              <Eyebrow>Rooms</Eyebrow>
              <h2 id="home-rooms" className="t-h2 mt-5 text-ocean">
                Three ways to stay, each with an open-air shower.
              </h2>
            </div>
            <TextLink href="/retreat#rooms" className="text-ocean">
              Compare rooms
            </TextLink>
          </div>
          {/* Swipe row on phones (three full-height room photos stacked made a very long scroll). */}
          <ul className="swipe-row mt-[var(--stack-y)]" data-clip-group>
            {[
              { img: images.roomDouble, name: "Private Double", meta: "Queen bed · 3 rooms", ratio: "4/5" },
              { img: images.roomTwin, name: "Shared Twin", meta: "Two single beds · 3 rooms", ratio: "4/5" },
              { img: images.roomQuad, name: "Quadruple", meta: "Bunk + two singles · 1 room", ratio: "4/5" },
            ].map((r) => (
              <li key={r.name} className="group">
                <Link href="/retreat#rooms" className="block">
                  <Photo image={r.img} ratio={r.ratio} sizes="(min-width: 640px) 31vw, 72vw" zoom effect="clip" />
                  {/* Name and details stack until there is room for one line, so all three cards match. */}
                  <div className="mt-4 border-b border-line pb-3 xl:flex xl:items-baseline xl:justify-between xl:gap-4">
                    <h3 className="t-h4 group-hover:text-ocean">{r.name}</h3>
                    <p className="t-meta mt-0.5 xl:mt-0">{r.meta}</p>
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
            <div className="mt-10 max-lg:hidden">
              <ButtonLink href="/packages" variant="light">
                Compare all packages
              </ButtonLink>
            </div>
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
                        <ArrowRight aria-hidden strokeWidth={1.5} className="ml-3 inline-block size-5 translate-y-[-0.1em] text-ivory/50 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:text-lagoon" />
                      </h3>
                      <p className="mt-3 max-w-md text-[0.9375rem] text-ivory/75">{p.summary}</p>
                    </div>
                    <p className="md:text-right">
                      <span className="block text-[0.8125rem] uppercase tracking-[0.14em] text-ivory/70">7 nights from</span>
                      <span className="mt-1 block text-xl font-semibold">{idr(p.from.idr)}</span>
                      <span className="block text-sm text-ivory/70">{eur(p.from.eur)} · quadruple room</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3 lg:hidden">
              <ButtonLink href="/packages" variant="light">
                Compare all packages
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* H. Location -------------------------------------------------------- */}
      <section className="section-y" aria-labelledby="home-location">
        <div className="container-x grid gap-12 md:grid-cols-12 md:items-center">
          <Photo image={images.sunset} ratio={{ base: "3/2", md: "4/5" }} sizes="(min-width: 768px) 42vw, 100vw" className="md:col-span-5" effect="clip" position="50% 45%" />
          <div className="md:col-span-6 md:col-start-7">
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
          <ul className="swipe-row lg:col-span-12" data-clip-group>
            {team.map((m) => (
              <li key={m.name}>
                <Link href="/team" className="group block">
                  <Photo image={m.image} ratio="1/1" sizes="(min-width: 640px) 30vw, 72vw" zoom effect="clip" />
                  <p className="mt-4 font-serif text-xl text-ocean">{m.name}</p>
                  <p className="t-meta">{m.role}</p>
                </Link>
              </li>
            ))}
          </ul>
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

      <ClosingCta image={images.dinnerCheers} />
      <MotionController />
    </>
  );
}
