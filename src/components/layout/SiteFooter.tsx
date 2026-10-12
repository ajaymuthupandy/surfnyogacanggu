import Link from "next/link";
import { SocialIcons } from "@/components/brand/SocialIcons";
import { getCurrentYear } from "@/lib/cached";
import { site, sisterCamps } from "@/content/site";

const footerLinks = [
  { label: "Contact us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "Our partners", href: "/our-partners" },
  { label: "Terms & conditions", href: "/terms-conditions" },
];

/** Three bands, as on the original: sister camps on lagoon, links on sea teal, copyright on charcoal. */
export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer className="text-center">
      <div className="bg-lagoon py-7 text-ink">
        <div className="container-x">
          <h2 className="t-title text-[1.0625rem] text-ink md:text-[1.25rem]">Check out our other surf camps</h2>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[0.8125rem]">
            {sisterCamps.map((c) => (
              <li key={c.href} className="flex items-center gap-1.5">
                <span aria-hidden className="size-1.5 rounded-full bg-ink/70" />
                <a href={c.href} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center hover:underline">
                  {c.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="on-dark bg-sea-deep py-8 text-white">
        <div className="container-x">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-3 text-[0.8125rem] font-medium uppercase tracking-[0.06em]">
              {footerLinks.map((l, i) => (
                <li key={l.href} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden className="text-white/60">|</span>}
                  <Link href={l.href} className="inline-flex min-h-9 items-center hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-3 text-[0.875rem]">
            <a href={site.whatsappHref} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center hover:underline">
              WhatsApp {site.phoneDisplay}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <span aria-hidden className="mx-3 text-white/60">·</span>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-9 items-center hover:underline">
              {site.email}
            </a>
          </p>
          <SocialIcons className="mt-3 justify-center" />
        </div>
      </div>

      <div className="on-dark bg-charcoal py-5 text-[0.875rem] text-white">
        <div className="container-x">
          <p>
            Copyright © {year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
