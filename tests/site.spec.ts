import { expect, test } from "@playwright/test";

const routes = ["/", "/surf", "/yoga", "/packages", "/retreat", "/location", "/team", "/faqs", "/contact", "/our-partners", "/green-season-in-bali", "/terms-conditions"];

test.describe("routes", () => {
  for (const r of routes) {
    test(`${r} renders with one h1, a footer and no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      const res = await page.goto(r);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("footer")).toContainText("+62 821 3143 859");
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }

  test("unknown routes return the 404 page", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("closed out");
  });

  test("legacy WordPress URLs redirect", async ({ page }) => {
    await page.goto("/holy-camp/");
    await expect(page).toHaveURL(/\/retreat$/);
    await page.goto("/level-1");
    await expect(page).toHaveURL(/\/surf#levels$/);
    await page.goto("/spa-treatments");
    await expect(page).toHaveURL(/\/packages#extras$/);
  });

  test("internal links resolve", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const r of routes) {
      await page.goto(r);
      const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => a.getAttribute("href")!.split("#")[0]));
      hrefs.forEach((h) => seen.add(h || "/"));
    }
    for (const h of seen) {
      const res = await request.get(h);
      expect(res.status(), h).toBe(200);
    }
  });

  test("no placeholder links", async ({ page }) => {
    for (const r of routes) {
      await page.goto(r);
      await expect(page.locator("a[href='#'], a:not([href])")).toHaveCount(0);
    }
  });
});

test.describe("interactions", () => {
  test("mobile menu opens, traps focus, closes on Escape and restores focus", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    for (let i = 0; i < 25; i++) await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => !!document.activeElement?.closest("header"));
    expect(inside).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });

  test("mobile menu navigates and closes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Packages" }).click();
    await expect(page).toHaveURL(/\/packages$/);
    await expect(page.getByRole("dialog", { name: "Site menu" })).toBeHidden();
  });

  test("FAQ accordion toggles with keyboard", async ({ page }) => {
    await page.goto("/faqs");
    const btn = page.getByRole("button", { name: "How do meals work?" });
    await expect(btn).toHaveAttribute("aria-expanded", "false");
    await btn.focus();
    await page.keyboard.press("Enter");
    await expect(btn).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText("Breakfast and dinner are freshly prepared")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(btn).toHaveAttribute("aria-expanded", "false");
  });

  test("surf level tabs follow arrow keys", async ({ page }) => {
    await page.goto("/surf#levels");
    const first = page.getByRole("tab", { name: /1\.1/ });
    await first.click();
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("tab", { name: /1\.2/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Tried surfing before");
    await page.keyboard.press("End");
    await expect(page.getByRole("tab", { name: /2\.2/ })).toBeFocused();
  });

  test("package explorer switches stay length and prices", async ({ page }) => {
    await page.goto("/packages");
    const balance = page.locator("#balance");
    await expect(balance).toContainText("IDR 21,100,000");
    await page.getByRole("radio", { name: /13/ }).check({ force: true });
    await expect(balance).toContainText("IDR 40,300,000");
    await expect(balance).toContainText("9 surf lessons");
    await expect(page.locator("#surf")).toContainText("IDR 30,970,000");
    await expect(page.locator("#yogi")).not.toContainText("surf lessons");
    const book = balance.getByRole("link", { name: /Book Balance/ });
    await expect(book).toHaveAttribute("href", "https://bookings.surfnyogabali.com/en/product/balance-package");
  });

  test("gallery lightbox opens, pages and closes", async ({ page }) => {
    await page.goto("/retreat");
    const thumbs = page.getByRole("button", { name: /Open photo/ });
    const total = await thumbs.count();
    const first = thumbs.first();
    await first.click();
    const viewer = page.getByRole("dialog", { name: "Photo viewer" });
    await expect(viewer).toBeVisible();
    await expect(viewer).toContainText(`1 / ${total}`);
    await page.keyboard.press("ArrowRight");
    await expect(viewer).toContainText(`2 / ${total}`);
    await page.keyboard.press("Escape");
    await expect(viewer).toBeHidden();
    await expect(first).toBeFocused();
  });

  test("contact form validates and never fakes success", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    const summary = page.getByRole("alert").first();
    await expect(summary).toContainText("Please check 3 fields");
    await expect(page.getByLabel(/^Name/)).toHaveAttribute("aria-invalid", "true");
    await page.getByLabel(/^Name/).fill("Test Guest");
    await page.getByLabel(/^Email/).fill("guest@example.com");
    await page.getByLabel(/^Message/).fill("Do you have space for 7 nights in November?");
    await page.getByRole("button", { name: "Send message" }).click();
    // Without email credentials the API answers 503: the form must say nothing was sent.
    // With credentials configured, it shows the real confirmation instead.
    await expect(page.getByText(/Online messages aren’t switched on yet|your message is on its way/)).toBeVisible();
    if (await page.getByText("Online messages aren’t switched on yet").isVisible()) {
      await expect(page.getByText("Nothing was sent.")).toBeVisible();
      await expect(page.getByRole("link", { name: "send it by email" })).toHaveAttribute("href", /^mailto:hello@surfnyogabali\.com/);
    }
  });

  test("browser back and forward work across routes", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Surf" }).click();
    await expect(page).toHaveURL(/\/surf$/);
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Yoga" }).click();
    await expect(page).toHaveURL(/\/yoga$/);
    await page.goBack();
    await expect(page).toHaveURL(/\/surf$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Learn to surf");
    await page.goForward();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Unroll your mat");
  });

  test("reduced motion shows all content without animation", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/location");
    const hidden = await page.$$eval("[data-reveal]", (els) => els.filter((e) => getComputedStyle(e).opacity === "0").length);
    expect(hidden).toBe(0);
    await ctx.close();
  });

  test("skip link moves focus to main content", async ({ page }) => {
    await page.goto("/packages");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
});
