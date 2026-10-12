// Audits the live reference site: screenshots, console errors, overflow, timing.
// Usage: node scripts/audit-reference.mjs <outDir>
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const out = process.argv[2] ?? 'audit-out';
fs.mkdirSync(out, { recursive: true });
const base = 'https://surfnyogacanggu.com';
const routes = ['/', '/surf/', '/yoga/', '/packages/', '/holy-camp/', '/location/', '/faqs/', '/contact/', '/team/', '/our-partners/'];
const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };

const browser = await chromium.launch({ channel: 'chrome' });
const report = [];
for (const [vpName, vp] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: vp, userAgent: vpName === 'mobile' ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148' : undefined });
  for (const r of routes) {
    const page = await ctx.newPage();
    page.setDefaultTimeout(30000);
    const errors = [];
    const failed = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)));
    page.on('requestfailed', (q) => failed.push(q.url().slice(0, 150)));
    page.on('response', (s) => s.status() >= 400 && failed.push(`${s.status()} ${s.url().slice(0, 150)}`));
    const t0 = Date.now();
    try {
      await page.goto(base + r, { waitUntil: 'domcontentloaded', timeout: 45000 });
    } catch (e) { errors.push('NAV ' + e.message.slice(0, 100)); }
    const loadMs = Date.now() - t0;
    await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const m = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const lcp = performance.getEntriesByType('largest-contentful-paint')?.at(-1)?.startTime;
      const res = performance.getEntriesByType('resource');
      const bytes = res.reduce((a, x) => a + (x.transferSize || 0), 0);
      const imgsNoAlt = [...document.images].filter((i) => !i.hasAttribute('alt') || i.alt.trim() === '').length;
      const h1 = [...document.querySelectorAll('h1')].map((h) => h.textContent.trim().slice(0, 60));
      return {
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
        height: document.documentElement.scrollHeight,
        domContentLoaded: Math.round(nav?.domContentLoadedEventEnd ?? 0),
        requests: res.length, transferKB: Math.round(bytes / 1024), imgsNoAlt, h1,
        scripts: document.scripts.length, lcp,
      };
    });
    // scroll through to trigger lazy content, then full-page screenshot
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(800);
    const name = `${vpName}-${r.replace(/\//g, '') || 'home'}.png`;
    await page.screenshot({ path: path.join(out, name), fullPage: true, timeout: 30000 }).catch((e) => errors.push('SHOT ' + e.message.slice(0, 80)));
    report.push({ vp: vpName, route: r, loadMs, ...m, errors: [...new Set(errors)].slice(0, 6), failed: [...new Set(failed)].slice(0, 8) });
    console.log(vpName, r, 'done', loadMs);
    await page.close().catch(() => {});
  }
  await ctx.close();
}
await browser.close();
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
for (const r of report) console.log(r.vp, r.route, `load ${r.loadMs}ms`, `req ${r.requests}`, `${r.transferKB}KB`, `ovX ${r.overflowX}`, `noAlt ${r.imgsNoAlt}`, `h1 ${JSON.stringify(r.h1)}`, `err ${r.errors.length}`, `fail ${r.failed.length}`);
