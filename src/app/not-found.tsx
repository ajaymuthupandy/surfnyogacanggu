import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/media/Photo";
import { images } from "@/content/images";
import { Eyebrow } from "@/components/ui/Blocks";

export default function NotFound() {
  return (
    <section className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
      <div className="container-x grid gap-12 pb-[var(--section-y)] md:grid-cols-12 md:items-center">
        <div className="md:col-span-6">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="t-h1 mt-5 text-ocean">
            This wave <span className="italic text-jungle">closed out.</span>
          </h1>
          <p className="t-lead measure mt-6">
            The page you were looking for doesn’t exist or has moved. Some older pages from our previous website now live
            in new places.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/packages" variant="secondary">
              See packages
            </ButtonLink>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
            {[
              ["Surf", "/surf"],
              ["Yoga", "/yoga"],
              ["The Retreat", "/retreat"],
              ["FAQs", "/faqs"],
              ["Contact", "/contact"],
            ].map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="link-underline inline-flex min-h-11 items-center text-ocean">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Photo image={images.surfFirstWave} ratio="4/5" sizes="(min-width: 768px) 40vw, 100vw" className="md:col-span-5 md:col-start-8" />
      </div>
    </section>
  );
}

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};
