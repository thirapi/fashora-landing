#!/usr/bin/env node
// Visual + mobile audit for the stylish-no-slop skill.
// Usage: node audit.mjs <url> [tag] [outDir]
//   tag     label for this run, e.g. "before" or "after" (default: "shot")
//   outDir  where screenshots go (default: $CLAUDE_SCRATCHPAD or ./audit-shots)
// Needs Playwright with Chromium. It is resolved from the current project, or from the
// directory in $PW_DIR (a folder whose node_modules contains playwright).
// Prints, per viewport: sideways overflow, small tap targets, invisible text, console errors.

import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const [, , url, tag = "shot", outArg] = process.argv;
if (!url) {
    console.error("Usage: node audit.mjs <url> [tag] [outDir]");
    process.exit(2);
}

function loadPlaywright() {
    const bases = [process.env.PW_DIR, process.cwd()].filter(Boolean);
    for (const base of bases) {
        try {
            return createRequire(path.join(path.resolve(base), "noop.js"))("playwright");
        } catch {}
    }
    console.error("Playwright not found. Install it where you run this (npm i -D playwright && npx playwright install chromium) or set PW_DIR.");
    process.exit(2);
}

const { chromium } = loadPlaywright();
const outDir = path.resolve(outArg || process.env.CLAUDE_SCRATCHPAD || "audit-shots");
fs.mkdirSync(outDir, { recursive: true });
const slug = new URL(url).pathname.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home";

const VIEWPORTS = [
    { w: 360, h: 780, mobile: true },
    { w: 390, h: 844, mobile: true },
    { w: 768, h: 1024, mobile: true },
    { w: 1440, h: 900, mobile: false },
];

const browser = await chromium.launch();
let problems = 0;
for (const vp of VIEWPORTS) {
    const page = await browser.newPage({ viewport: { width: vp.w, height: vp.h }, isMobile: vp.mobile, hasTouch: vp.mobile });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(2500);
    // Scroll through so lazy images and on-scroll reveals run, then return to top.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 600) {
        await page.evaluate((v) => window.scrollTo(0, v), y);
        await page.waitForTimeout(100);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);

    const r = await page.evaluate((isMobile) => {
        const vw = document.documentElement.clientWidth;
        const clippedByAncestor = (el) => {
            for (let a = el.parentElement; a; a = a.parentElement) if (/(hidden|clip|auto|scroll)/.test(getComputedStyle(a).overflowX)) return true;
            return false;
        };
        const overflow = [];
        for (const el of document.querySelectorAll("body *")) {
            const b = el.getBoundingClientRect();
            if (!b.width || getComputedStyle(el).position === "fixed") continue;
            if ((b.right > vw + 1 || b.left < -1) && !clippedByAncestor(el)) overflow.push(`${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]}`);
        }
        const small = isMobile
            ? [...document.querySelectorAll("a, button, [role=button], input, select")]
                  .filter((el) => {
                      const b = el.getBoundingClientRect();
                      return b.width && b.height && (b.height < 32 || b.width < 32) && getComputedStyle(el).visibility !== "hidden";
                  })
                  .map((el) => `"${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 24)}" ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`)
            : [];
        const invisible = [...document.querySelectorAll("h1, h2, h3, p, li")]
            .filter((el) => el.getClientRects().length && el.textContent.trim() && Number(getComputedStyle(el).opacity) < 0.05)
            .map((el) => el.textContent.trim().slice(0, 30));
        return { sw: document.documentElement.scrollWidth, vw, overflow: [...new Set(overflow)].slice(0, 15), small: small.slice(0, 20), invisible: invisible.slice(0, 10) };
    }, vp.mobile);

    const file = path.join(outDir, `${slug}-${tag}-${vp.w}.png`);
    await page.screenshot({ path: file, fullPage: true });
    const bad = r.sw > r.vw || r.overflow.length || r.invisible.length || errors.length;
    if (bad) problems++;
    console.log(`\n[${vp.w}px] ${bad ? "CHECK" : "ok"}  ${file}`);
    if (r.sw > r.vw) console.log(`  sideways scroll: page is ${r.sw}px wide`);
    if (r.overflow.length) console.log(`  overflowing: ${r.overflow.join(", ")}`);
    if (r.invisible.length) console.log(`  invisible text: ${r.invisible.join(" | ")}`);
    if (r.small.length) console.log(`  small tap targets (<32px): ${r.small.join(", ")}`);
    if (errors.length) console.log(`  console errors: ${errors.slice(0, 3).join(" | ")}`);
    await page.close();
}
await browser.close();
console.log(`\n${problems ? `${problems} viewport(s) need a look.` : "All viewports clean."} Compare the screenshots with the other run before calling it done.`);
