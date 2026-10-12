import { cacheLife } from "next/cache";
import { activeOffers } from "@/content/site";

/** Offers expire by date, so filter them inside a cache entry that refreshes daily. */
export async function getActiveOffers() {
  "use cache";
  cacheLife("days");
  return activeOffers(new Date());
}

export async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
