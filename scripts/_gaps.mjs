// Measure empty vertical bands inside <main> on each page.
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const [base = "http://localhost:3477", out = "gaps-out", widthsArg = "1440,390", routesArg] = process.argv.slice(2);
const routes = routesArg
  ? routesArg.split(",")
  : ["/", "/surf", "/yoga", "/packages", "/retreat", "/location", "/team", "/faqs", "/contact", "/our-partners", "/green-season-in-bali", "/terms-conditions"];
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
for (const w of widthsArg.split(",").map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 900 }, reducedMotion: "reduce" });
  for (const r of routes) {
    const page = await ctx.newPage();
    await page.goto(base + r, { waitUntil: "load" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 500));
    });
    const gaps = await page.evaluate(() => {
      const main = document.querySelector("main");
      const sy = window.scrollY;
      const boxes = [];
      const bodyBg = getComputedStyle(document.body).backgroundColor;
      for (const el of main.querySelectorAll("*")) {
        if (!el.getClientRects().length) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || cs.display === "none") continue;
        const b = el.getBoundingClientRect();
        if (b.height === 0 || b.width === 0) continue;
        const visual =
          ["IMG", "SVG", "VIDEO", "IFRAME", "INPUT", "TEXTAREA", "SELECT", "BUTTON", "PICTURE"].includes(el.tagName.toUpperCase()) ||
          (cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== bodyBg) ||
          cs.backgroundImage !== "none" ||
          [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
        if (visual) boxes.push([b.top + sy, b.bottom + sy, el]);
        // borders count as content lines
        if (parseFloat(cs.borderTopWidth) > 0) boxes.push([b.top + sy, b.top + sy + 1, el]);
        if (parseFloat(cs.borderBottomWidth) > 0) boxes.push([b.bottom + sy - 1, b.bottom + sy, el]);
      }
      boxes.sort((a, b) => a[0] - b[0]);
      const mainTop = main.getBoundingClientRect().top + sy, mainBot = main.getBoundingClientRect().bottom + sy;
      const res = [];
      let cur = mainTop, curEl = null;
      const desc = (el) => {
        if (!el) return "(main top)";
        const s = el.closest("section,[data-band],[aria-label]");
        const t = (el.textContent || el.getAttribute?.("alt") || "").trim().slice(0, 40);
        return `${el.tagName.toLowerCase()} "${t}" in ${s ? (s.getAttribute("aria-label") || s.getAttribute("aria-labelledby") || s.className.slice(0, 40)) : "?"}`;
      };
      for (const [t, b, el] of boxes) {
        if (t - cur > 0) res.push({ at: Math.round(cur), gap: Math.round(t - cur), after: desc(curEl), before: desc(el) });
        if (b > cur) { cur = b; curEl = el; }
      }
      res.push({ at: Math.round(cur), gap: Math.round(mainBot - cur), after: desc(curEl), before: "(main end/footer)" });
      return res.filter((g) => g.gap >= 40);
    });
    console.log(`\n== ${w} ${r}`);
    for (const g of gaps) console.log(`${String(g.gap).padStart(4)}px @${g.at}  after ${g.after}  →  before ${g.before}`);
    await page.screenshot({ path: path.join(out, `${w}-${r.replace(/\//g, "_") || "_home"}.png`), fullPage: true });
    await page.close();
  }
}
await browser.close();
