import type { Metadata } from "next";
import { Award, ShieldCheck, Target, TrendingUp, UserRound } from "lucide-react";
import { MotionController } from "@/components/motion/MotionController";
import { Gallery } from "@/components/media/Gallery";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowList, IconStrip, Intro, PageHero, QuoteBand, ReadyCta, RelatedTiles, RowText, SectionTitle, SplitRow } from "@/components/ui/Blocks";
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
        title="Learn to surf in Canggu"
        intro={
          <>
            Are you looking for the perfect place to learn to surf in Bali? We offer tailor-made programmes for surf
            learners and guiding sessions for more advanced surfers. Only 1:1 sessions, so you can progress really fast.
          </>
        }
        image={images.surfWhitewater}
        position="45% 55%"
      />

      <div className="pt-[var(--section-y)]">
        <IconStrip
          items={[
            { icon: UserRound, label: "Private 1:1 lessons" },
            { icon: Award, label: "Certified surf coaches" },
            { icon: Target, label: "Personalised teaching" },
            { icon: ShieldCheck, label: "Top of the range equipment" },
            { icon: TrendingUp, label: "Beginner to advanced" },
          ]}
        />
      </div>

      <section className="section-y" aria-label="Our surf programmes">
        <div className="container-x">
          <Intro className="mt-0">
            <p data-reveal="up">
              Our surf programmes include plenty of time in the water, plus video analysis, feedback and surf theory
              classes, delivered by our team over the surfing week. Each session is progressive and goal-oriented, and at
              the end of it your coach talks you through how you progressed with the new skill taught on the beach.
            </p>
            <p data-reveal="up">
              We are careful not to mix ability levels: you get your own instructor just for yourself, so you never have
              to wait for others to keep up or feel left behind.
            </p>
          </Intro>
        </div>
      </section>

      <section className="container-x" aria-label="The surf week">
        <SplitRow image={images.surfBoard} position="40% 35%">
          <SectionTitle align="left" size="row">
            What’s included?
          </SectionTitle>
          <ArrowList className="mt-6" items={included} />
          <div className="mt-8">
            <ButtonLink href={booking.surf}>Book now</ButtonLink>
          </div>
        </SplitRow>
        <SplitRow image={images.surfRack} reverse>
          <SectionTitle align="left" size="row">
            Location &amp; surf check
          </SectionTitle>
          <RowText>
            <p>
              Bali’s south coast is a wave paradise, with fantastic surf spots within easy reach of the camp. Most of the
              breaks are within 10 minutes.
            </p>
            <p>
              Every morning we check the surf online and with our local surfing friends, and decide which beach to head
              to. That depends on the ability level of each guest and the swell, so the chances are high that you’ll have
              ideal conditions whatever level you surf. Sessions usually start after the morning yoga class.
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.surfPopup}>
          <SectionTitle align="left" size="row">
            Your first surf lesson
          </SectionTitle>
          <RowText>
            <p>
              Some people are instantly confident in the waves, while others are intimidated by the ocean. Everyone,
              without exception, enjoys their first day of surfing.
            </p>
            <p>
              Your first lesson takes place at one of the best beginner beaches in Canggu or Kuta: warm water, sandy
              bottoms, shallow water and no dangerous sea life or rip currents.
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.surfDryLand} reverse>
          <SectionTitle align="left" size="row">
            On the sand, then in the water
          </SectionTitle>
          <RowText>
            <p>
              The lesson starts on the beach with a warm-up, an introduction to the break and your beginner board, then
              lying in the right position, paddling and the pop-up (or a four-step method if that suits you better).
            </p>
            <p>
              Before you head in, you learn the safety techniques: protecting yourself, your board and others in the
              water. Then the fun starts. Within a few days, most guests aim to catch waves on their own.
            </p>
          </RowText>
        </SplitRow>
        <SplitRow image={images.balanceBoard} position="45% 40%">
          <SectionTitle align="left" size="row">
            Video analysis &amp; surf theory
          </SectionTitle>
          <RowText>
            <p>
              After each session there is theory and video analysis. Your coach reviews your surfing with you, going
              through your strengths and the areas to improve next. The footage is shared with you free of charge.
            </p>
            <p>Video analysis runs every day except Saturday.</p>
          </RowText>
        </SplitRow>
      </section>

      <section id="levels" className="section-y mt-[var(--section-y)] scroll-mt-[var(--header-h)] bg-mist" aria-labelledby="levels-title">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="levels-title">Find your level</SectionTitle>
          </div>
          <div className="mt-10">
            <LevelFinder levels={surfLevels} />
          </div>
          <p className="t-small mx-auto mt-8 max-w-[40rem] text-center">
            If you aren’t sure what level you are, no problem. Our instructors will assess your level once you arrive and
            place you in the right programme.
          </p>
        </div>
      </section>

      <QuoteBand
        image={images.surfWhitewater}
        position="45% 50%"
        quote="Surfing soothes me. It’s always been a kind of Zen experience for me. The ocean is so magnificent, peaceful and awesome. The rest of the world disappears for me when I’m on a wave."
        cite="Paul Walker"
      />

      <section className="section-y" aria-labelledby="surf-faqs">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="surf-faqs">Frequently asked questions</SectionTitle>
          </div>
          <div className="mx-auto mt-10 max-w-[50rem]">
            <Accordion items={surfFaqs} />
          </div>
        </div>
      </section>

      <section className="pb-[var(--section-y)]" aria-labelledby="pricing">
        <div className="container-x">
          <div data-reveal="up">
            <SectionTitle id="pricing">Pricing</SectionTitle>
            <Intro>
              <p>
                Additional surf lessons are <strong className="font-semibold text-deep">IDR 950,000 (≈ €48)</strong>,
                including video analysis and insurance.
              </p>
            </Intro>
          </div>
          <div className="mx-auto mt-10 max-w-[60rem]">
            <Gallery items={[images.readingWall, images.surfShaka, images.surfFirstWave, images.surfWalk, images.scooter]} />
          </div>
        </div>
      </section>

      <ReadyCta />
      <RelatedTiles keys={["yoga", "retreat", "packages"]} />
      <MotionController />
    </>
  );
}
