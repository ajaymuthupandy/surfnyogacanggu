import type { Metadata } from "next";
import { AtSign, Mail, Phone } from "lucide-react";
import { MotionController } from "@/components/motion/MotionController";
import { InfoColumns, PageHero, SectionTitle } from "@/components/ui/Blocks";
import { ContactForm } from "@/components/contact/ContactForm";
import { images } from "@/content/images";
import { booking, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Questions about surf, yoga or your stay in Canggu? WhatsApp ${site.phoneDisplay}, email ${site.email}, or send us a message. We reply within 24 hours.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in touch"
        intro={
          <>
            Want to save your spot, or have any questions you’d like to ask?
            <br className="hidden sm:block" /> Get in touch and receive a reply within 24 hours.
          </>
        }
        image={images.gardenTable}
        position="45% 50%"
      />

      <section className="section-y" aria-label="Contact details">
        <div className="container-x">
          <InfoColumns
            items={[
              { icon: Phone, label: "WhatsApp", value: site.phoneDisplay, href: site.whatsappHref, note: "Quickest for quick questions" },
              { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}`, note: "Reply within 24 hours" },
              { icon: AtSign, label: "Instagram", value: site.instagramHandle, href: "https://www.instagram.com/surfnyogaretreats/", note: "Daily life at our camps" },
            ]}
          />
        </div>
      </section>

      <section className="on-dark section-y bg-sea-deep text-white" aria-labelledby="send">
        <div className="container-x max-w-[48rem]">
          <SectionTitle id="send" tone="white">
            Send a message
          </SectionTitle>
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section-y text-center" aria-label="Book online">
        <div className="container-x">
          <h2 className="text-[1.5rem] font-normal text-heading md:text-[1.875rem]">Ready to book?</h2>
          <p className="mx-auto mt-3 max-w-[36rem]">
            Choose your dates and room directly in our{" "}
            <a href={booking.home} target="_blank" rel="noopener" className="font-semibold text-deep underline underline-offset-4">
              booking system<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
      </section>
      <MotionController />
    </>
  );
}
