import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { ClosingCta, Eyebrow, FactIndex, PageHero } from "@/components/ui/Blocks";
import { Accordion } from "@/components/ui/Accordion";
import { LevelFinder } from "@/components/surf/LevelFinder";
import { images } from "@/content/images";
import { surfLevels } from "@/content/surf";
import { faqGroups } from "@/content/faqs";
import { booking } from "@/content/site";

export const metadata: Metadata = {
  title: "Learn to Surf in Canggu: 1:1 Coaching & Video Analysis",
  description:
    "Private surf lessons in Canggu with ISA-certified coaches, video analysis and surf theory. Programmes for total beginners to advanced intermediates, with boards, transfers and insurance included.",
  alternates: { canonical: "/surf" },
  openGraph: { images: [{ url: "/og/surf.jpg", width: 1200, height: 630 }] },
};

const approach = [
  { title: "Private 1:1 sessions", body: "You get an instructor just for yourself, so you never wait for others to keep up or feel left behind." },
  { title: "Certified coaches", body: "Coaching follows the ISA method, delivered by certified surf coaches." },
  { title: "Progressive and goal-oriented", body: "Each session builds on the last. Afterwards your coach talks through the new skill and how you progressed." },
  { title: "Top-range equipment", body: "Soft-tops to start, hard boards when your coach decides you're ready. Rash vest and zinc included." },
  { title: "Beginner to advanced", body: "Tailor-made programmes for learners and guided sessions for more experienced surfers." },
];

const included = [
  "Surf coaching with an ISA-certified coach",
  "Transfers to and from the camp by car or scooter",
  "All surf equipment and a rash vest",
  "Surfboard insurance",
  "Video analysis and surf theory",
];

export default function SurfPage() {
  const surfFaqs = faqGroups.find((g) => g.id === "surf")!.items;
  return (
    <>
      <PageHero
        eyebrow="Surf"
        title={
          <>
            Learn to surf in Bali, <span className="italic text-jungle">one-to-one.</span>
          </>
        }
        intro="Tailor-made programmes for surf learners and guiding sessions for more advanced surfers. Only private sessions, so you progress fast."
        image={images.surfWhitewater}
      >
        <ButtonLink href="/packages#surf">Surf packages</ButtonLink>
        <ButtonLink href="#levels" variant="secondary" arrow={false}>
          Find your level
        </ButtonLink>
      </PageHero>

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The approach</Eyebrow>
            <h2 className="t-h2 mt-5 text-ocean" data-reveal>
              Plenty of time in the water, and a coach who’s watching.
            </h2>
            <p className="mt-6 text-ink-soft" data-reveal>
              Our programmes include video analysis, feedback and surf theory classes across the week. We’re careful
              never to mix ability levels.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FactIndex items={approach} />
          </div>
        </div>
      </section>

      {/* Surf check: full-bleed editorial strip */}
      <section className="on-dark bg-ocean-deep text-ivory" aria-labelledby="surf-check">
        <div className="grid lg:grid-cols-2">
          <Photo image={images.surfWalk} ratio="4/5" sizes="(min-width: 1024px) 50vw, 100vw" effect="parallax" className="lg:[&>div]:h-full lg:[&>div]:!aspect-auto" />
          <div className="container-x flex flex-col justify-center py-20 lg:max-w-[44rem] lg:px-16 xl:px-20">
            <Eyebrow tone="lagoon">Location &amp; surf check</Eyebrow>
            <h2 id="surf-check" className="t-h2 mt-5" data-reveal>
              Most breaks are ten minutes away. We pick one every morning.
            </h2>
            <p className="mt-6 text-ivory/80" data-reveal>
              Bali’s south coast is a wave paradise. Each morning we check the surf online and with our local surfing
              friends, then choose the beach that suits your level and the swell, so the odds are high you’ll have ideal
              conditions whatever level you surf.
            </p>
            <p className="mt-4 text-ivory/80" data-reveal>
              Lesson times are set the night before. Sessions usually start after the morning yoga class and last about
              four hours, including the drive.
            </p>
          </div>
        </div>
      </section>

      {/* First lesson as a sequence */}
      <section className="section-y" aria-labelledby="first-lesson">
        <div className="container-x">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <Eyebrow>Your first lesson</Eyebrow>
              <h2 id="first-lesson" className="t-h2 mt-5 text-ocean">
                Everyone, without exception, enjoys their first day.
              </h2>
            </div>
            <p className="text-ink-soft md:col-span-5 md:col-start-8 md:self-end" data-reveal>
              Some people are instantly confident in the waves; others are intimidated by the ocean. Your first lesson
              happens at one of the best beginner beaches in Canggu or Kuta: warm water, sandy bottoms, shallow water and
              no dangerous sea life or rip currents.
            </p>
          </div>

          <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
            {[
              {
                img: images.surfDryLand,
                step: "On the sand",
                body: "A warm-up, an introduction to the break and your beginner board, then lying in the right position, paddling and the pop-up (or a four-step method if that suits you better).",
              },
              {
                img: images.surfBoard,
                step: "Safety first",
                body: "Before you head in, you learn the safety techniques: protecting yourself, your board and others in the water.",
              },
              {
                img: images.surfFirstWave,
                step: "Into the water",
                body: "Then the fun starts. The day ends with a summary of the skills you’ll cover this week. Within five days, most guests aim to catch waves on their own.",
              },
            ].map((s, i) => (
              <li key={s.step} className={i === 1 ? "md:mt-20" : i === 2 ? "md:mt-40" : ""}>
                <Photo image={s.img} ratio="3/4" sizes="(min-width: 768px) 31vw, 100vw" effect="clip" />
                <p className="mt-5 font-serif text-sm italic text-jungle">Step {i + 1}</p>
                <h3 className="t-h4 mt-1">{s.step}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Video analysis */}
      <section className="section-y border-y border-line bg-paper" aria-labelledby="video">
        <div className="container-x grid gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <Eyebrow>Video analysis &amp; surf theory</Eyebrow>
            <h2 id="video" className="t-h2 mt-5 text-ocean" data-reveal>
              The difference between practising and progressing.
            </h2>
            <p className="mt-6 text-ink-soft" data-reveal>
              After each session you get theory and video analysis. Your coach reviews your surfing, going through your
              strengths and where to improve next. The footage is shared with you free of charge.
            </p>
            <p className="t-meta mt-4" data-reveal>
              Video analysis runs day after day, except Saturdays.
            </p>
          </div>
          <div className="grid grid-cols-5 gap-4 md:col-span-6 md:col-start-7">
            <Photo image={images.balanceBoard} ratio="4/5" sizes="(min-width: 768px) 28vw, 60vw" className="col-span-3" effect="clip" position="40% 40%" />
            <Photo image={images.surfRack} ratio="2/3" sizes="(min-width: 768px) 18vw, 40vw" className="col-span-2 mt-16" effect="clip" />
          </div>
        </div>
      </section>

      {/* Levels */}
      <section id="levels" className="on-dark section-y scroll-mt-[var(--header-h)] bg-ocean text-ivory" aria-labelledby="levels-title">
        <div className="container-x">
          <div className="mb-14 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <Eyebrow tone="lagoon">Find your level</Eyebrow>
              <h2 id="levels-title" className="t-h2 mt-5">
                Five levels, from first paddle to cutbacks.
              </h2>
            </div>
            <p className="text-ivory/75 md:col-span-5 md:col-start-8 md:self-end">
              Not sure where you fit? No problem. Your coach assesses your level when you arrive.
            </p>
          </div>
          <LevelFinder levels={surfLevels} />
        </div>
      </section>

      {/* Included + pricing */}
      <section className="section-y" aria-labelledby="included">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>What’s included</Eyebrow>
            <h2 id="included" className="t-h2 mt-5 text-ocean">
              Everything but the sunscreen.
            </h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {included.map((i) => (
                <li key={i} className="py-4">
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-10 bg-sand-soft/70 p-6 md:p-8">
              <h3 className="t-eyebrow text-jungle">Extra lessons</h3>
              <p className="mt-3 font-serif text-[2rem] leading-none text-ocean">IDR 950,000</p>
              <p className="t-meta mt-2">≈ €48 per additional lesson, including video analysis and insurance.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={booking.surf}>Book the Surf package</ButtonLink>
              <TextLink href="/packages" className="text-ocean">
                Compare packages
              </TextLink>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="t-h3 text-ocean">Surf questions</h2>
            <div className="mt-6">
              <Accordion items={surfFaqs} />
            </div>
          </div>
        </div>
      </section>

      <figure className="container-x pb-[var(--section-y)] text-center" data-reveal>
        <blockquote className="t-h3 mx-auto max-w-3xl italic text-ocean [font-variation-settings:'opsz'_72]">
          “Surfing soothes me. It’s always been a kind of Zen experience for me. The ocean is so magnificent, peaceful, and awesome. The rest of the world disappears for me when I’m on a wave.”
        </blockquote>
        <figcaption className="t-meta mt-4">Paul Walker</figcaption>
      </figure>

      <ClosingCta image={images.surfShaka} title="Ready to paddle out?" />
      <MotionController />
    </>
  );
}
