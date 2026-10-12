import type { Metadata } from "next";
import { MotionController } from "@/components/motion/MotionController";
import { Photo } from "@/components/media/Photo";
import { Eyebrow } from "@/components/ui/Blocks";
import { ContactForm } from "@/components/contact/ContactForm";
import { images } from "@/content/images";
import { booking, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Questions about surf, yoga or your stay in Canggu? WhatsApp ${site.phoneDisplay}, email ${site.email}, or send us a message. We reply within 24 hours.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "WhatsApp", value: site.phoneDisplay, href: site.whatsappHref, note: "Quickest for quick questions" },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, note: "Reply within 24 hours" },
  { label: "Instagram", value: site.instagramHandle, href: "https://www.instagram.com/surfnyogaretreats/", note: "Daily life at our camps" },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Get in touch</Eyebrow>
            <h1 className="t-h1 mt-5 text-ocean">
              Save your spot, <span className="italic text-jungle">or just say hello.</span>
            </h1>
            <p className="t-lead mt-6">Ask us anything about your stay. You’ll hear back within 24 hours.</p>

            <ul className="mt-10 border-t border-line">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-line">
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                    className="group grid grid-cols-[6.5rem_1fr] items-baseline gap-x-4 py-5"
                  >
                    <span className="t-eyebrow text-jungle">{c.label}</span>
                    <span>
                      <span className="link-underline link-grow text-lg font-semibold text-ocean">{c.value}</span>
                      <span className="t-meta mt-1 block">{c.note}</span>
                    </span>
                    {c.href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>

            <p className="t-meta mt-8">
              Ready to book? Choose dates and rooms directly in our{" "}
              <a href={booking.home} target="_blank" rel="noopener" className="link-underline text-ocean">
                booking system<span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>

            <Photo image={images.gardenTable} ratio="4/3" sizes="(min-width: 1024px) 36vw, 100vw" className="mt-12 hidden lg:block" effect="clip" />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="bg-sand-soft/60 p-6 sm:p-8 md:p-10">
              <h2 className="t-h3 text-ocean">Send a message</h2>
              <p className="t-meta mb-8 mt-2">Fields marked required are needed for us to reply.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <div className="h-[var(--section-y)]" />
      <MotionController />
    </>
  );
}
