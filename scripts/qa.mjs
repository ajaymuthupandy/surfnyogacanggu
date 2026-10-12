// Visual + functional smoke check of the local site.
// Usage: node scripts/qa.mjs <baseUrl> <outDir> [routes comma-separated] [widths comma-separated]
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const [base = "http://localhost:3477", out = "qa-out", routesArg, widthsArg] = process.argv.slice(2);
const routes = routesArg
  ? routesArg.split(",")
  : ["/", "/surf", "/yoga", "/packages", "/retreat", "/location", "/team", "/faqs", "/contact", "/our-partners", "/green-season-in-bali", "/terms-conditions", "/does-not-exist"];
const widths = (widthsArg ?? "1440,390").split(",").map(Number);
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const results = [];
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, deviceScaleFactor: 1 });
  for (const r of routes) {
    const page = await ctx.newPage();
    const errors = [];
    const failed = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 220)));
    page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message.slice(0, 220)));
    page.on("response", (s) => s.status() >= 400 && !s.url().includes("does-not-exist") && failed.push(`${s.status()} ${s.url().slice(0, 140)}`));
    const res = await page.goto(base + r, { waitUntil: "load", timeout: 90000 });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 90));
      }
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 1500));
    });
    const m = await page.evaluate(() => {
      const overflowX = document.documentElement.scrollWidth - window.innerWidth;
      const wide = [...document.querySelectorAll("body *")]
        .filter((el) => el.getClientRects().length && el.getBoundingClientRect().right > window.innerWidth + 1)
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
      const hidden = [...document.querySelectorAll("[data-reveal]")].filter(
        (el) => el.getClientRects().length && getComputedStyle(el).opacity === "0",
      ).length;
      const h1 = document.querySelectorAll("h1").length;
      const imgsNoAlt = [...document.images].filter((i) => !i.hasAttribute("alt")).length;
      const brokenImgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getClientRects().length).map((i) => i.src.slice(0, 80));
      const smallTargets = [...document.querySelectorAll("a, button")]
        .filter((el) => {
          const b = el.getBoundingClientRect();
          return el.getClientRects().length && b.width > 0 && (b.height < 24 || b.width < 24) && !el.closest("p, li p, dd");
        })
        .slice(0, 5)
        .map((el) => (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 30));
      return { overflowX, wide, hidden, h1, imgsNoAlt, brokenImgs, smallTargets, title: document.title };
    });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(400);
    const name = `${w}-${r.replace(/\//g, "_") || "_home"}.png`;
    await page.screenshot({ path: path.join(out, name), fullPage: true });
    results.push({ w, r, status: res?.status(), ...m, errors, failed });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(out, "qa.json"), JSON.stringify(results, null, 2));
for (const x of results) {
  const flags = [];
  if (x.overflowX > 0) flags.push(`OVERFLOW ${x.overflowX}px ${x.wide.join(" | ")}`);
  if (x.hidden) flags.push(`HIDDEN-REVEALS ${x.hidden}`);
  if (x.h1 !== 1) flags.push(`H1x${x.h1}`);
  if (x.imgsNoAlt) flags.push(`NOALT ${x.imgsNoAlt}`);
  if (x.brokenImgs.length) flags.push(`BROKENIMG ${x.brokenImgs.join(",")}`);
  if (x.smallTargets.length) flags.push(`SMALL ${x.smallTargets.join("/")}`);
  if (x.errors.length) flags.push(`ERR ${x.errors.join(" || ")}`);
  if (x.failed.length) flags.push(`FAIL ${x.failed.join(", ")}`);
  console.log(`${x.w} ${x.r} [${x.status}] ${x.title.slice(0, 50)} ${flags.length ? "\n   " + flags.join("\n   ") : "OK"}`);
}
