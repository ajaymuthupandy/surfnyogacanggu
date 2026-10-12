import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Blocks";
import { faqGroups } from "@/content/faqs";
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
      <section className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <div className="container-x grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow>FAQs</Eyebrow>
            <h1 className="t-h1 mt-5 text-ocean">Good to know before you go.</h1>
          </div>
          <p className="t-lead md:col-span-4 md:col-start-9">
            Can’t find your answer? Email{" "}
            <a href={`mailto:${site.email}`} className="link-underline text-ocean">
              {site.email}
            </a>{" "}
            and we’ll reply within 24 hours.
          </p>
        </div>
      </section>

      <section className="section-y pt-14 md:pt-20">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="FAQ topics" className="lg:col-span-3">
            <ul className="flex flex-wrap gap-2 lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:flex-col lg:gap-0 lg:border-t lg:border-line">
              {faqGroups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="inline-flex min-h-11 items-center rounded-[var(--radius-md)] border border-line px-4 text-[0.9375rem] font-medium hover:border-ocean lg:w-full lg:rounded-none lg:border-0 lg:border-b lg:px-0"
                  >
                    {g.title}
                    <span className="ml-auto pl-3 text-sm text-ink-soft">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-16 lg:col-span-8 lg:col-start-5">
            {faqGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-[calc(var(--header-h)+1.5rem)]">
                <h2 id={`${g.id}-h`} className="t-h3 mb-6 text-ocean">
                  {g.title}
                </h2>
                <Accordion items={g.items} />
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="container-x flex flex-col gap-6 py-16 md:flex-row md:items-center md:justify-between">
          <h2 className="t-h3 max-w-xl text-ocean">Still wondering about something?</h2>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={site.whatsappHref}>WhatsApp us</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Send a message
            </ButtonLink>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <MotionController />
    </>
  );
}
