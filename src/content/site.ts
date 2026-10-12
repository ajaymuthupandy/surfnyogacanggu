/**
 * Business facts, verified against surfnyogacanggu.com (audited 12 Oct 2026).
 * See docs/REDESIGN_AUDIT.md for sources and the conflicts that were resolved.
 */

export const site = {
  name: "Surf & Yoga Canggu",
  legalName: "Surf & Yoga Retreat Bali",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://surfnyogacanggu.com",
  description:
    "An all-inclusive surf camp and yoga retreat in Padonan, Canggu. Seven rooms, a bamboo shala, 1:1 surf coaching with video analysis, and breakfast and dinner every day.",
  locality: "Padonan, Canggu",
  region: "Bali",
  country: "Indonesia",
  email: "hello@surfnyogabali.com",
  // The WhatsApp widget and homepage both use this number. The contact page's
  // "+62 813143859" is missing a digit and the tel: link pointed to a Sri Lankan line.
  phoneDisplay: "+62 821 3143 859",
  phoneHref: "tel:+628213143859",
  whatsappHref: "https://wa.me/628213143859",
  instagramHandle: "@surfnyogaretreats",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Padonan%2C+Canggu%2C+Bali",
} as const;

export const booking = {
  home: "https://bookings.surfnyogabali.com/en",
  balance: "https://bookings.surfnyogabali.com/en/product/balance-package",
  surf: "https://bookings.surfnyogabali.com/en/product/surf-package",
  yogi: "https://bookings.surfnyogabali.com/en/product/yogi-package",
} as const;

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/surfnyogaretreats/" },
  { label: "Facebook", href: "https://www.facebook.com/surfnyogaretreats" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCiX8LQLSISTWkhG6LwX7HYA" },
] as const;

export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "Surf", href: "/surf" },
  { label: "Yoga", href: "/yoga" },
  { label: "The Retreat", href: "/retreat" },
  { label: "Packages", href: "/packages" },
  { label: "Location", href: "/location" },
];

export const secondaryNav: NavItem[] = [
  { label: "Team", href: "/team" },
  { label: "FAQs", href: "/faqs" },
  { label: "Partners", href: "/our-partners" },
  { label: "Green season", href: "/green-season-in-bali" },
  { label: "Contact", href: "/contact" },
];

/** Sister camps, as linked in the live site's footer. */
export const sisterCamps = [
  { label: "Uluwatu", href: "https://surfnyogauluwatu.com" },
  { label: "Lombok", href: "https://surfnyogalombok.com" },
  { label: "Siargao", href: "https://surfnyogasiargao.com" },
  { label: "Mirissa", href: "https://surfnyogasrilanka.com/" },
  { label: "Arugam Bay", href: "https://surfnyogaarugambay.com/" },
  { label: "Hiriketiya", href: "https://surfnyogahiriketiya.com/" },
  { label: "Maldives", href: "https://surfnyogamaldives.com/" },
  { label: "Portugal", href: "https://surfnyogaportugal.com/" },
  { label: "Nicaragua", href: "https://surfnyoganicaragua.com" },
  { label: "Brazil", href: "https://surfnyogabrazil.com" },
] as const;

/**
 * Offers from the live site's announcement bar (Oct 2026).
 * `until` hides an offer automatically after that date (pages revalidate daily).
 */
export const offers: { title: string; detail?: string; until?: string }[] = [
  { title: "Free airport pickup", detail: "With stays of 7 nights or more." },
  { title: "Free massage", detail: "With a minimum 9-night stay." },
  {
    title: "October: 25% off stays this month",
    detail: "Use code BALIWAVES. Minimum booking amount IDR 10,500,000.",
    until: "2026-10-31",
  },
];

export function activeOffers(now = new Date()) {
  return offers.filter((o) => !o.until || new Date(`${o.until}T23:59:59+08:00`) >= now);
}
