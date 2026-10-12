import type { Metadata } from "next";
import Image from "next/image";
import { MotionController } from "@/components/motion/MotionController";
import { PageHero, QuoteBand, ReadyCta, RelatedTiles } from "@/components/ui/Blocks";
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
  const people = [...team, { name: houseTeam.names, role: houseTeam.role, image: houseTeam.image, bio: [houseTeam.bio] }];
  return (
    <>
      <PageHero
        title="Meet the team"
        intro="Our team is made up of different nationalities from many walks of life, making the camp vibe all the more interesting."
        image={images.stoneStatue}
        position="35% 45%"
      />

      {/* Four columns side by side, each with a round portrait, as on the original */}
      <section className="section-y" aria-label="Team members">
        <ul className="container-x grid gap-y-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {people.map((m, i) => (
            <li
              key={m.name}
              className="border-line px-6 py-8 text-center lg:border-l lg:first:border-l-0"
              data-reveal="up"
              data-delay={i * 0.12}
            >
              <div className="relative mx-auto size-40 overflow-hidden rounded-full bg-mist">
                <Image src={m.image.src} alt={m.image.alt} fill sizes="160px" className="object-cover" style={{ objectPosition: m.image.position }} />
              </div>
              <h2 className="t-title mt-6 text-[1.0625rem] text-heading">{m.name}</h2>
              <p className="mt-1 text-[0.875rem] italic text-deep">{m.role}</p>
              <div className="prose-body mt-4 text-[0.875rem] leading-relaxed">
                {m.bio.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <QuoteBand image={images.gazebo} quote="As wide as the ocean, as wide is our passion in what we do. Together we create the best time of your life!" />

      <ReadyCta title="Ready for the trip of a lifetime with us?" />
      <RelatedTiles keys={["packages", "surf", "yoga"]} />
      <MotionController />
    </>
  );
}
