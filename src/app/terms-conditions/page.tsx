import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Blocks";
import terms from "@/content/terms.json";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Booking, payment, cancellation and participation terms for Surf & Yoga Retreat Bali.",
  alternates: { canonical: "/terms-conditions" },
  robots: { index: true, follow: true },
};

type Block = { type: "h" | "p" | "li"; text: string } | { type: "table"; rows: string[][] };

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * The source marks section titles inconsistently (some as list items in ALL CAPS), so
 * an ALL-CAPS short item is treated as a section heading. Text is reproduced verbatim.
 */
/** "2. THE BOOKING" → "2. The booking", keeping the brand name capitalised. */
const sentenceCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/[a-z]/, (c) => c.toUpperCase())
    .replace(/surf & yoga/gi, "Surf & Yoga")
    .replace(/\bcovid\b/gi, "Covid");

function isSection(b: Block) {
  if (b.type === "table" || b.type === "h") return false;
  const t = b.text.trim();
  return t.length < 60 && /^[0-9. ]*[A-Z][A-Z &’'/-]+$/.test(t);
}

export default function TermsPage() {
  const blocks = (terms as Block[]).slice(1); // first block is the page title
  const sections = blocks.filter(isSection).map((b) => (b as { text: string }).text);

  return (
    <>
      <section className="pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)]">
        <div className="container-x">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="t-h1 mt-5 text-ocean">Terms &amp; conditions</h1>
        </div>
      </section>
      <section className="section-y pt-12">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="Sections" className="lg:col-span-3">
            <ul className="space-y-1 text-[0.9375rem] lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              {sections.map((s) => (
                <li key={s}>
                  <a href={`#${slug(s)}`} className="inline-flex min-h-9 items-center text-ink-soft hover:text-ocean">
                    {sentenceCase(s.replace(/^[0-9. ]+/, ""))}
                  </a>
                </li>
              ))}
              <li>
                <a href="#cancellation" className="inline-flex min-h-9 items-center text-ink-soft hover:text-ocean">
                  Cancellation refunds
                </a>
              </li>
            </ul>
          </nav>
          <div className="max-w-[44rem] text-[1rem] leading-relaxed text-ink-soft lg:col-span-8 lg:col-start-5">
            {blocks.map((b, i) => {
              if (b.type === "table")
                return (
                  <table key={i} className="my-6 w-full text-left text-sm">
                    <tbody>
                      {b.rows.map((r, j) => (
                        <tr key={j} className="border-b border-line">
                          {r.map((c, k) => (
                            <td key={k} className="py-2 pr-4">
                              {c}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                );
              if (isSection(b))
                return (
                  <h2 key={i} id={slug(b.text)} className="t-h4 mb-3 mt-12 scroll-mt-[calc(var(--header-h)+1.5rem)] text-ocean first:mt-0">
                    {sentenceCase(b.text)}
                  </h2>
                );
              if (b.text.startsWith("Cancellation in days before arrival"))
                return (
                  <p key={i} id="cancellation" className="mt-5 scroll-mt-[calc(var(--header-h)+1.5rem)] font-semibold text-ink">
                    {b.text}
                  </p>
                );
              if (b.type === "li")
                return (
                  <p key={i} className="relative mt-2 pl-5 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-jungle">
                    {b.text}
                  </p>
                );
              return (
                <p key={i} className="mt-4 whitespace-pre-line">
                  {b.text}
                </p>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
