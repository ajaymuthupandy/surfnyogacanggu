import { booking } from "./site";

/**
 * Package prices transcribed from surfnyogacanggu.com/packages (last modified 16 Jul 2026).
 * IDR is the billing currency; EUR figures are the site's own approximations at 1 € = 20,500 IDR.
 * Note: the live 10-night Surf / Private Double price reads "22.950.00 IDR" (a typo);
 * the €1,110 approximation confirms 22,950,000.
 */

export type RoomKey = "double" | "twin" | "quad";
export type PackageKey = "balance" | "surf" | "yogi";
export type Nights = 3 | 5 | 7 | 10 | 13;

export type Price = { idr: number; eur: number };

export type Package = {
  key: PackageKey;
  name: string;
  tagline: string;
  summary: string;
  bookingUrl: string;
  includesSurf: boolean;
  includesYoga: boolean;
  prices: Record<Nights, Record<RoomKey, Price>>;
};

export const durations: Nights[] = [3, 5, 7, 10, 13];

export const rooms: Record<RoomKey, { label: string; short: string; note?: string }> = {
  double: {
    label: "Private Double",
    short: "Double",
    note: "Single occupancy of a double room is possible with a 20% surcharge on the package price.",
  },
  twin: { label: "Shared Twin", short: "Twin" },
  quad: { label: "Quadruple", short: "Quad" },
};

const p = (idr: number, eur: number): Price => ({ idr, eur });

export const packages: Package[] = [
  {
    key: "balance",
    name: "Balance",
    tagline: "For those who want it all",
    summary: "Surf lessons with video analysis, two yoga classes a day and mindful workshops.",
    bookingUrl: booking.balance,
    includesSurf: true,
    includesYoga: true,
    prices: {
      3: { double: p(9_870_000, 477), twin: p(7_000_000, 339), quad: p(6_800_000, 329) },
      5: { double: p(14_250_000, 689), twin: p(11_460_000, 554), quad: p(11_150_000, 539) },
      7: { double: p(21_100_000, 1019), twin: p(17_200_000, 831), quad: p(16_700_000, 807) },
      10: { double: p(30_000_000, 1450), twin: p(24_600_000, 1189), quad: p(23_900_000, 1155) },
      13: { double: p(40_300_000, 1949), twin: p(33_100_000, 1600), quad: p(32_250_000, 1559) },
    },
  },
  {
    key: "surf",
    name: "Surf",
    tagline: "For all water addicts",
    summary: "Coached surf sessions, video analysis and dry-land training, without the yoga timetable.",
    bookingUrl: booking.surf,
    includesSurf: true,
    includesYoga: false,
    prices: {
      3: { double: p(6_780_000, 328), twin: p(5_150_000, 249), quad: p(4_950_000, 239) },
      5: { double: p(10_860_000, 525), twin: p(8_125_000, 393), quad: p(7_760_000, 375) },
      7: { double: p(16_210_000, 784), twin: p(12_390_000, 599), quad: p(11_890_000, 575) },
      10: { double: p(22_950_000, 1110), twin: p(17_510_000, 847), quad: p(16_790_000, 812) },
      13: { double: p(30_970_000, 1500), twin: p(23_870_000, 1156), quad: p(22_950_000, 1110) },
    },
  },
  {
    key: "yogi",
    name: "Yogi",
    tagline: "For all yogis and yoginis",
    summary: "Morning and evening classes in the bamboo shala, plus the daily workshop programme.",
    bookingUrl: booking.yogi,
    includesSurf: false,
    includesYoga: true,
    prices: {
      3: { double: p(6_100_000, 295), twin: p(4_450_000, 215), quad: p(4_250_000, 205) },
      5: { double: p(10_350_000, 500), twin: p(7_650_000, 369), quad: p(7_250_000, 350) },
      7: { double: p(14_630_000, 707), twin: p(10_830_000, 523), quad: p(10_300_000, 498) },
      10: { double: p(21_100_000, 1019), twin: p(15_620_000, 755), quad: p(14_900_000, 719) },
      13: { double: p(27_500_000, 1329), twin: p(20_370_000, 985), quad: p(19_450_000, 940) },
    },
  },
];

/** Surf lessons included per stay length (from the live "Inclusions for all packages" tabs). */
export const surfLessons: Record<Nights, number> = { 3: 2, 5: 3, 7: 5, 10: 7, 13: 9 };

export function inclusions(pkg: Package, nights: Nights): string[] {
  const list: string[] = [`${nights} nights accommodation`];
  if (pkg.includesYoga) list.push("Two yoga classes a day", "Mindful workshops");
  if (pkg.includesSurf)
    list.push(
      `${surfLessons[nights]} surf lessons`,
      "Surf equipment and board insurance",
      "Video analysis day after day (except Saturday)",
    );
  list.push(`${nights} breakfasts and ${nights} dinners, freshly prepared`);
  if (pkg.includesSurf) list.push("Dry surf training equipment");
  list.push("Ice bath", "Unlimited Balian volcanic spring water, tea and coffee");
  return list;
}

export const priceNotes = [
  "Prices include 15%++ government and service taxes.",
  "All payments are made in Indonesian Rupiah. Euro amounts are approximate, at 1 € = 20,500 IDR.",
  "Single occupancy of a Private Double carries a 20% surcharge on the package price.",
];

export const idr = (n: number) => `IDR ${n.toLocaleString("en-US")}`;
export const eur = (n: number) => `≈ €${n.toLocaleString("en-US")}`;

/** On-site extras with prices published on the live Surf, Yoga, Spa and FAQ pages. */
export const extras = [
  { name: "Additional surf lesson", price: "IDR 950,000 (≈ €48)", note: "Includes video analysis and insurance." },
  { name: "Balinese massage, 60 min", price: "€30", note: "Full-body treatment with acupressure, stretches and aromatherapy." },
  { name: "Balinese massage, 90 min", price: "€50" },
  { name: "Airport transfer", price: "IDR 550,000 (≈ €30)", note: "Private air-conditioned car, 45 minutes to 1 hour." },
];

export const yogaPasses = [
  { name: "Drop-in class", idr: 150_000, eur: 8 },
  { name: "3-class pass", idr: 380_000, eur: 20 },
  { name: "5-class pass", idr: 535_000, eur: 28 },
];
