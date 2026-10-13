/**
 * Business facts, verified against surfnyogacanggu.com (audited 12 Oct 2026).
 * See docs/REDESIGN_AUDIT.md for sources and the conflicts that were resolved.
 */

import { images } from "./images";
import type { Tile } from "@/components/ui/Blocks";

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

/** Header order follows the original: Home, Surf, Yoga, The Retreat, Packages, More Info ▾, Contact. */
export const primaryNav: NavItem[] = [
  { label: "Surf", href: "/surf" },
  { label: "Yoga", href: "/yoga" },
  { label: "The Retreat", href: "/retreat" },
  { label: "Packages", href: "/packages" },
];

/** The "More Info" dropdown. */
export const secondaryNav: NavItem[] = [
  { label: "Location", href: "/location" },
  { label: "Team", href: "/team" },
  { label: "FAQs", href: "/faqs" },
  { label: "Our Partners", href: "/our-partners" },
  { label: "Green Season in Bali", href: "/green-season-in-bali" },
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

/** Photo tiles linking between pages (copy adapted from the original's tiles). */
export type TileKey = "surf" | "yoga" | "retreat" | "packages" | "location" | "team" | "faqs";

export const pageTiles: Record<TileKey, Tile> = {
  surf: {
    title: "Surf",
    href: "/surf",
    image: images.surfBoard,
    position: "40% 30%",
    text: "Our surf programmes include plenty of time in the water, plus video analysis, feedback and surf theory classes, delivered by our coaches over the week.",
  },
  yoga: {
    title: "Yoga",
    href: "/yoga",
    image: images.shalaStanding,
    text: "Roll out the mat and get ready for our wide variety of yoga classes. Here you’ll learn a lot about your body, spirit and philosophy.",
  },
  retreat: {
    title: "The Retreat",
    href: "/retreat",
    image: images.poolAerial,
    text: "The spacious Surf & Yoga retreat is hidden between rice fields and family houses. Easy to reach, and a short scooter ride from the surf breaks.",
  },
  packages: {
    title: "Packages",
    href: "/packages",
    image: images.gazebo,
    text: "Check out our wide selection of surf and yoga packages to find the one that suits all your needs.",
  },
  location: {
    title: "Location",
    href: "/location",
    image: images.templeShrine,
    text: "Padonan in Canggu is a quiet area between rice fields, minutes from the beaches. Perfect for surfing, relaxing and sunset adventures.",
  },
  team: {
    title: "Team",
    href: "/team",
    image: images.kitchenTeam,
    position: "50% 30%",
    text: "Our team comes from different nationalities and many walks of life, which makes the camp vibe the most colourful one.",
  },
  faqs: {
    title: "FAQs",
    href: "/faqs",
    image: images.loungeStatues,
    text: "Have some questions about our surf camp, surfing and yoga, or Bali in general? Check out our FAQs for some helpful info.",
  },
};

/**
 * Offers from the live site's announcement bar (Oct 2026).
 * `until` hides an offer automatically after that date (pages revalidate daily).
 * `kind` picks the icon on the home page; `badge` puts a short tag on the booking photo.
 */
export type Offer = { title: string; detail?: string; until?: string; kind: "transfer" | "wellness" | "discount"; badge?: string };

export const offers: Offer[] = [
  { title: "Free airport pickup", detail: "With stays of 7 nights or more.", kind: "transfer" },
  { title: "Free massage", detail: "With a minimum 9-night stay.", kind: "wellness" },
  {
    title: "October: 25% off stays this month",
    detail: "Use code BALIWAVES. Minimum booking amount IDR 10,500,000.",
    until: "2026-10-31",
    kind: "discount",
    badge: "October offer · 25% off",
  },
];

export function activeOffers(now = new Date()) {
  return offers.filter((o) => !o.until || new Date(`${o.until}T23:59:59+08:00`) >= now);
}
