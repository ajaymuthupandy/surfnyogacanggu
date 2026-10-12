import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero, ReadyCta, SectionTitle } from "@/components/ui/Blocks";
import { faqGroups } from "@/content/faqs";
import { images } from "@/content/images";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQs: Surf Lessons, Rooms, Meals & Getting to Canggu",
  description:
    "Answers about surf lessons, levels and boards, meals, kids and non-surfers, airport transfers, visas and booking at Surf & Yoga Canggu.",
  alternates: { canonical: "/faqs" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  ),
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        title="FAQs"
        intro={
          <>
            Can’t find your answer? Email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">
              {site.email}
            </a>{" "}
            and we’ll reply within 24 hours.
          </>
        }
        image={images.diningTerrace}
        position="45% 50%"
      />

      <section className="section-y" aria-label="Frequently asked questions">
        <div className="container-x max-w-[54rem]">
          <nav aria-label="FAQ topics">
            <ul className="flex flex-wrap justify-center gap-2">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="inline-flex min-h-11 items-center border border-line px-4 text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-deep transition-colors hover:border-deep hover:bg-deep hover:text-white"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-14 space-y-16">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-[calc(var(--header-h)+1.5rem)]">
                <SectionTitle id={`${g.id}-h`} size="row">
                  {g.title}
                </SectionTitle>
                <div className="mt-8">
                  <Accordion items={g.items} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <ReadyCta title="Still wondering about something?" href="/contact" label="Get in touch" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <MotionController />
    </>
  );
}
