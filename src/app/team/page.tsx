import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { ClosingCta, Eyebrow } from "@/components/ui/Blocks";
import { images } from "@/content/images";
import { houseTeam, team } from "@/content/team";

export const metadata: Metadata = {
  title: "Meet the Team",
  description:
    "Meet the people behind Surf & Yoga Canggu: co-founder Priyal, manager Atre, main yoga teacher Id Yani, and Wayan, Kadek, Tiny and Rindho in the kitchen and housekeeping.",
  alternates: { canonical: "/team" },
  openGraph: { images: [{ url: "/og/team.jpg", width: 1200, height: 630 }] },
};

export default function TeamPage() {
  return (
    <>
      <section className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <div className="container-x grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow>Team</Eyebrow>
            <h1 className="t-h1 mt-5 text-ocean">
              As wide as the ocean, <span className="italic text-jungle">so is our passion.</span>
            </h1>
          </div>
          <p className="t-lead md:col-span-4 md:col-start-9">
            Our team comes from different nationalities and many walks of life, which makes the camp vibe all the more
            interesting.
          </p>
        </div>
      </section>

      <section className="section-y pt-16 md:pt-24" aria-label="Team members">
        <div className="container-x space-y-20 md:space-y-28">
          {team.map((m, i) => (
            <article key={m.name} className="grid gap-8 md:grid-cols-12 md:gap-10" aria-labelledby={`m-${i}`}>
              {/* Square sources (400px) are shown square and no wider than their pixels, so they stay sharp. */}
              <div className={`md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : "md:col-start-1"}`}>
                <Photo
                  image={m.image}
                  ratio={m.image.width === m.image.height ? "1/1" : "4/5"}
                  sizes="(min-width: 768px) 30vw, 80vw"
                  effect="clip"
                  className={`${m.image.width === m.image.height ? "max-w-[25rem]" : "max-w-[30rem]"} ${i % 2 ? "md:ml-auto" : ""}`}
                />
              </div>
              <div className={`md:col-span-5 md:self-center ${i % 2 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}>
                <p className="t-eyebrow text-jungle">{m.role}</p>
                <h2 id={`m-${i}`} className="t-h2 mt-3 text-ocean">
                  {m.name}
                </h2>
                <div className="prose-body mt-6 text-ink-soft" data-reveal>
                  {m.bio.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="on-dark bg-ocean text-ivory" aria-labelledby="house">
        <Photo image={houseTeam.image} ratio="2/1" sizes="100vw" className="[&>div]:max-md:!aspect-[4/3]" position="50% 25%" />
        <div className="container-x section-y grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="t-eyebrow text-lagoon">{houseTeam.role}</p>
            <h2 id="house" className="t-h2 mt-3">
              {houseTeam.names}
            </h2>
          </div>
          <p className="text-ivory/80 md:col-span-6 md:col-start-7 md:self-end" data-reveal>
            {houseTeam.bio}
          </p>
        </div>
      </section>

      <ClosingCta image={images.gazebo} title="Together we create the best time of your life." />
      <MotionController />
    </>
  );
}
