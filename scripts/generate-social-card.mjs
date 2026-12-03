#!/usr/bin/env node
/**
 * Generates the social preview card (og:image / twitter:image) from the real
 * landing page hero, so the card always matches the site's text and artwork.
 *
 * Usage:
 *   pnpm social-card                          # builds the site, serves it, captures the hero
 *   pnpm social-card --skip-build             # reuse the existing ./build
 *   pnpm social-card --url http://localhost:3000/   # capture a running dev server
 *   pnpm social-card --out static/img/social-card.png
 *
 * Commit the generated image: it lives in static/, so the next build ships it.
 */
import { spawn, spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

const WIDTH = 1200;
const HEIGHT = 630;
const PORT = 3456;

const { values: args } = parseArgs({
  options: {
    url: { type: "string" },
    out: { type: "string", default: "static/img/social-card.png" },
    "skip-build": { type: "boolean", default: false },
    scale: { type: "string", default: "1" },
  },
});

const outPath = resolve(args.out);

let server;
let url = args.url;

try {
  if (!url) {
    if (!args["skip-build"]) {
      run("pnpm", ["build"]);
    }
    server = spawn("pnpm", ["docusaurus", "serve", "--port", String(PORT), "--no-open"], {
      stdio: "ignore",
      detached: true,
    });
    url = `http://localhost:${PORT}/`;
    await waitForServer(url);
  }

  await capture(url, outPath);
  console.log(`Social card written to ${outPath}`);
} finally {
  if (server) {
    // Kill the whole process group (pnpm -> docusaurus).
    process.kill(-server.pid, "SIGTERM");
  }
}

async function capture(pageUrl, path) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: WIDTH, height: HEIGHT },
      deviceScaleFactor: Number(args.scale),
      colorScheme: "dark",
      reducedMotion: "reduce",
    });
    await page.goto(pageUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    await page.evaluate(() => {
      const hero = document.querySelector('section[aria-labelledby="hero-title"]');
      if (!hero) throw new Error("Hero section not found on the landing page");

      // Only the hero goes on the card: drop the navbar and everything below.
      document.querySelector(".navbar")?.remove();
      document.querySelectorAll("footer, .theme-announcement-bar").forEach((el) => el.remove());
      for (const sibling of [...hero.parentElement.children]) {
        if (sibling !== hero) sibling.remove();
      }

      // Buttons mean nothing in a static image, and the lead paragraph is too
      // small to read in a link preview, so the card keeps the headline only.
      const subtitle = hero.querySelector("#hero-title")?.nextElementSibling;
      while (subtitle?.nextElementSibling) subtitle.nextElementSibling.remove();

      // Brand the eyebrow so the card says what it is: "CHARTED CODING · <tagline>".
      const eyebrow = hero.querySelector("#hero-title")?.previousElementSibling;
      if (eyebrow && !eyebrow.textContent.startsWith("Charted Coding")) {
        const blink = eyebrow.firstElementChild;
        blink?.after(document.createTextNode("Charted Coding · "));
      }

      // Fit the hero into the card. The voyage strip (route + boat) keeps its own
      // layout; only the sizes that assume a tall desktop viewport are tightened.
      hero.style.minHeight = "0";
      hero.style.height = "630px";
      hero.style.boxSizing = "border-box";
      hero.style.padding = "64px 64px 0";
      hero.style.setProperty("--voyage-height", "190px");
      hero.style.setProperty("--boat-width", "300px");
      hero.style.setProperty("--boat-right", "6%");
      hero.style.setProperty("--boat-bottom", "40px");

      const content = hero.firstElementChild;
      content.style.gap = "20px";
      content.style.margin = "0";

      const title = hero.querySelector("#hero-title");
      title.style.fontSize = "150px";

      document.documentElement.style.overflow = "hidden";
      window.scrollTo(0, 0);
    });

    await mkdir(dirname(path), { recursive: true });
    await page.locator('section[aria-labelledby="hero-title"]').screenshot({ path });
  } finally {
    await browser.close();
  }
}

function run(cmd, cmdArgs) {
  const result = spawnSync(cmd, cmdArgs, { stdio: "inherit" });
  if (result.status !== 0) {
    throw new Error(`${cmd} ${cmdArgs.join(" ")} exited with ${result.status}`);
  }
}

async function waitForServer(target, timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(target);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server at ${target} did not start within ${timeoutMs}ms`);
}
