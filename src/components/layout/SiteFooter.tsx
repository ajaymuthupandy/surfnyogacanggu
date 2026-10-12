import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { getCurrentYear } from "@/lib/cached";
import { primaryNav, secondaryNav, site, sisterCamps, socials, booking } from "@/content/site";

export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer className="on-dark bg-ocean-deep text-ivory">
      {/* Most pages end on the dark closing CTA; the hairline marks where the footer begins. */}
      <div className="container-x" aria-hidden>
        <div className="border-t border-line-dark" />
      </div>
      <div className="container-x pb-10 pt-14 md:pt-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/75">
              A seven-room surf camp and yoga retreat between rice fields and family homes in {site.locality},
              about ten minutes from the beach.
            </p>
            <dl className="mt-8 space-y-3 text-[0.9375rem]">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <dt className="w-24 text-ivory/70">WhatsApp</dt>
                <dd>
                  <a href={site.whatsappHref} target="_blank" rel="noopener" className="link-underline inline-block py-1">
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <dt className="w-24 text-ivory/70">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="link-underline inline-block py-1">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <dt className="w-24 text-ivory/70">Find us</dt>
                <dd>
                  <a href={site.mapsHref} target="_blank" rel="noopener" className="link-underline inline-block py-1">
                    {site.locality}, {site.region}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="t-eyebrow text-lagoon">Stay</h2>
              <ul className="mt-4 space-y-1">
                {primaryNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline link-grow inline-flex min-h-10 items-center text-ivory/85 hover:text-ivory">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={booking.home}
                    target="_blank"
                    rel="noopener"
                    className="link-underline link-grow inline-flex min-h-10 items-center text-ivory/85 hover:text-ivory"
                  >
                    Book online<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="t-eyebrow text-lagoon">More</h2>
              <ul className="mt-4 space-y-1">
                {secondaryNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline link-grow inline-flex min-h-10 items-center text-ivory/85 hover:text-ivory">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/terms-conditions" className="link-underline link-grow inline-flex min-h-10 items-center text-ivory/85 hover:text-ivory">
                    Terms &amp; conditions
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="t-eyebrow text-lagoon">Follow</h2>
              <ul className="mt-4 space-y-1">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener" className="link-underline link-grow inline-flex min-h-10 items-center text-ivory/85 hover:text-ivory">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-16 border-t border-line-dark pt-8">
          <h2 className="t-eyebrow text-ivory/70">Surf &amp; Yoga Retreats elsewhere</h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {sisterCamps.map((c) => (
              <li key={c.href}>
                <a href={c.href} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center text-ivory/70 hover:text-ivory">
                  {c.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 flex flex-wrap justify-between gap-4 text-sm text-ivory/70">
          <span>
            © {year} {site.name}
          </span>
          <span>Payments are made in Indonesian Rupiah.</span>
        </p>
      </div>
    </footer>
  );
}
