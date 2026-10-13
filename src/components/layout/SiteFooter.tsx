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

/** A palm frond drawn as a curved rib with tapering leaflets; decorative, set in the sister-camps band corners. */
function PalmFrond({ className = "" }: { className?: string }) {
  const leaflets = Array.from({ length: 13 }, (_, i) => {
    const t = (i + 1) / 14;
    const x = 10 + t * 200;
    const y = 120 - Math.sin(t * Math.PI * 0.9) * 70;
    const len = 70 - Math.abs(t - 0.45) * 70;
    return { x, y, len, angle: -20 - t * 25 };
  });
  return (
    <svg aria-hidden viewBox="0 0 240 160" fill="none" className={className}>
      <path d="M8 124C60 70 140 40 230 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {leaflets.map(({ x, y, len, angle }, i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d={`M0 0Q${len * 0.5} -6 ${len} -2Q${len * 0.5} 4 0 0Z`} fill="currentColor" transform={`rotate(${angle})`} />
          <path d={`M0 0Q${len * 0.5} 6 ${len} 2Q${len * 0.5} -4 0 0Z`} fill="currentColor" transform={`rotate(${angle + 115})`} />
        </g>
      ))}
    </svg>
  );
}

/** Three bands, as on the original: sister camps on pale shore blue, links on harbour teal, copyright on charcoal. */
export async function SiteFooter() {
  const year = await getCurrentYear();
  return (
    <footer className="text-center">
      <div className="relative isolate overflow-hidden bg-shore py-7 text-slate">
        <PalmFrond className="pointer-events-none absolute -bottom-6 -left-8 -z-10 w-44 text-white/35 md:w-60" />
        <PalmFrond className="pointer-events-none absolute -bottom-6 -right-8 -z-10 w-44 -scale-x-100 text-white/35 md:w-60" />
        <div className="container-x">
          <h2 className="t-title text-[1.0625rem] text-slate md:text-[1.25rem]">Check out our other surf camps</h2>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-[0.8125rem]">
            {sisterCamps.map((c) => (
              <li key={c.href} className="flex items-center gap-1.5">
                <span aria-hidden className="size-1 rounded-full bg-slate/80" />
                <a href={c.href} target="_blank" rel="noopener" className="inline-flex min-h-9 items-center hover:underline">
                  {c.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="on-dark bg-harbour py-8 text-white">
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
          <SocialIcons className="mt-3 justify-center gap-3" circle="bg-white text-harbour hover:bg-shore hover:text-slate" />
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
