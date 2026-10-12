import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/packages", priority: 0.9 },
  { path: "/surf", priority: 0.9 },
  { path: "/yoga", priority: 0.9 },
  { path: "/retreat", priority: 0.8 },
  { path: "/location", priority: 0.7 },
  { path: "/faqs", priority: 0.7 },
  { path: "/team", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/green-season-in-bali", priority: 0.5 },
  { path: "/our-partners", priority: 0.4 },
  { path: "/terms-conditions", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r.path}`, changeFrequency: "monthly", priority: r.priority }));
}
