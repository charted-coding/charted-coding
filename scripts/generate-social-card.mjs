#!/usr/bin/env node
/**
 * Generates the social preview cards (og:image / twitter:image) from the real
 * landing page hero, so every card matches the site's text and artwork:
 *   - static/img/social-card.png (landing page)
 *   - static/img/social/<slug>.png (each doc page under docs/)
 *
 * Usage:
 *   pnpm social-card                 # build, serve, capture all social cards
 *   pnpm social-card --skip-build    # reuse the existing ./build
 *   pnpm social-card --url http://localhost:3000/   # capture a running dev server
 *   pnpm social-card --check         # CI: fail if any committed card is stale
 *
 * Commit the generated images: they live in static/, so the next build ships them.
 *
 * Rendering happens in the official Playwright Docker image (matching the
 * installed Playwright version) so the output is pixel-identical on every
 * machine with the same CPU architecture: macOS and Linux anti-alias text and
 * curves differently, which would make --check fail for no reason. CI runs on
 * arm64 to match Apple Silicon. Pass --no-docker to render with the local
 * browser instead (output is then not comparable with CI).
 *
 * --check renders to build/social-card-check/ and compares with the committed
 * cards; on mismatch it writes diff PNGs there and exits 1.
 */
import { spawn, spawnSync } from "node:child_process";
import { access, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import pixelmatch from "pixelmatch";
import { chromium } from "playwright";
import { PNG } from "pngjs";

const WIDTH = 1200;
const HEIGHT = 630;
const PORT = 3456;
const CHECK_DIR = resolve("build/social-card-check");

const { values: args } = parseArgs({
  options: {
    url: { type: "string" },
    out: { type: "string", default: "static/img/social-card.png" },
    "skip-build": { type: "boolean", default: false },
    scale: { type: "string", default: "1" },
    check: { type: "boolean", default: false },
    "max-diff": { type: "string", default: "0" },
    docker: { type: "boolean", default: true },
    "no-docker": { type: "boolean", default: false },
  },
});

const useDocker = args.docker && !args["no-docker"];
const landingCommittedPath = resolve(args.out);
const docCards = await discoverDocCards(resolve("docs"));

const cards = [
  {
    id: "landing",
    kind: "landing",
    committedPath: landingCommittedPath,
    outPath: args.check ? resolve(CHECK_DIR, "social-card.png") : landingCommittedPath,
  },
  ...docCards.map((doc) => {
    const committedPath = resolve("static/img/social", `${doc.slug}.png`);
    return {
      id: doc.slug,
      kind: "doc",
      title: doc.title,
      eyebrow: doc.eyebrow,
      committedPath,
      outPath: args.check ? resolve(CHECK_DIR, "social", `${doc.slug}.png`) : committedPath,
    };
  }),
];

let server;
let url = args.url;

try {
  if (!url) {
    if (!args["skip-build"]) {
      run("pnpm", ["build"]);
    }
    // Bind every interface so the Docker container can reach the host.
    server = spawn(
      "pnpm",
      ["docusaurus", "serve", "--port", String(PORT), "--host", "0.0.0.0", "--no-open"],
      { stdio: "ignore", detached: true },
    );
    url = `http://localhost:${PORT}/`;
    await waitForServer(url);
  }

  if (useDocker) {
    process.exitCode = runInDocker(url);
  } else {
    await captureAll(url, cards);
    if (args.check) {
      let allOk = true;
      for (const card of cards) {
        const ok = await compare(card);
        if (!ok) allOk = false;
      }
      process.exitCode = allOk ? 0 : 1;
    } else {
      console.log(`Generated ${cards.length} social cards.`);
    }
  }
} finally {
  if (server) {
    // Kill the whole process group (pnpm -> docusaurus).
    process.kill(-server.pid, "SIGTERM");
  }
}

/** Walks docs/ and builds card descriptors for each markdown page. */
async function discoverDocCards(docsRoot, dir = docsRoot) {
  const entries = await readdir(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  const results = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await discoverDocCards(docsRoot, fullPath)));
      continue;
    }
    if (!/\.(md|mdx)$/.test(entry.name)) continue;

    const raw = await readFile(fullPath, "utf8");
    const title = parseFrontmatterTitle(raw, fullPath);
    const rel = relative(docsRoot, fullPath).replace(/\.(md|mdx)$/, "");
    const parts = rel.split("/").map((segment) => segment.replace(/^\d+-/, ""));
    if (parts[parts.length - 1] === "index") {
      parts.pop();
    }
    const slug = parts.join("/");
    const eyebrow = resolveEyebrow(rel);

    results.push({ slug, title, eyebrow });
  }
  return results;
}

function parseFrontmatterTitle(content, filePath) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    throw new Error(`Missing frontmatter in ${filePath}`);
  }
  const titleMatch = match[1].match(/^title:\s*(.+)$/m);
  if (!titleMatch) {
    throw new Error(`Missing title in frontmatter of ${filePath}`);
  }
  return titleMatch[1].trim().replace(/^["']|["']$/g, "");
}

function resolveEyebrow(relPath) {
  if (relPath.startsWith("3-principles/") && !relPath.endsWith("/index")) {
    return "Charted Coding · Principle";
  }
  if (relPath.startsWith("4-practices/") && !relPath.endsWith("/index")) {
    return "Charted Coding · Practice";
  }
  return "Charted Coding";
}

/** Re-runs this script with --no-docker inside the Playwright image. */
function runInDocker(hostUrl) {
  const require = createRequire(import.meta.url);
  const { version } = require("playwright/package.json");
  const image = `mcr.microsoft.com/playwright:v${version}-noble`;
  const containerUrl = hostUrl.replace(/\/\/(localhost|127\.0\.0\.1)\b/, "//host.docker.internal");
  const cwd = process.cwd();
  const user =
    process.platform === "linux" ? ["--user", `${process.getuid()}:${process.getgid()}`] : [];

  const scriptArgs = [
    relative(cwd, new URL(import.meta.url).pathname),
    "--no-docker",
    "--url",
    containerUrl,
    "--out",
    relative(cwd, landingCommittedPath),
    "--scale",
    args.scale,
    "--max-diff",
    args["max-diff"],
    ...(args.check ? ["--check"] : []),
  ];

  console.log(`Rendering in ${image}`);
  const result = spawnSync(
    "docker",
    [
      "run",
      "--rm",
      "--add-host=host.docker.internal:host-gateway",
      "--ipc=host",
      ...user,
      "-e",
      "HOME=/tmp",
      "-v",
      `${cwd}:/work`,
      "-w",
      "/work",
      image,
      "node",
      ...scriptArgs,
    ],
    { stdio: "inherit" },
  );
  if (result.error) throw result.error;
  return result.status ?? 1;
}

async function captureAll(pageUrl, cardList) {
  const browser = await chromium.launch({
    // Avoid platform font-rendering quirks (subpixel positioning, LCD text).
    args: [
      "--font-render-hinting=none",
      "--disable-font-subpixel-positioning",
      "--disable-lcd-text",
    ],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: WIDTH, height: HEIGHT },
      deviceScaleFactor: Number(args.scale),
      colorScheme: "dark",
      reducedMotion: "reduce",
    });
    await page.goto(pageUrl, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    // Snapshot the clean DOM once so each card renders without reloading.
    const initialBodyHTML = await page.evaluate(() => document.body.innerHTML);

    for (const card of cardList) {
      await page.evaluate(
        ({ html, cardData }) => {
          document.body.innerHTML = html;

          const hero = document.querySelector('section[aria-labelledby="hero-title"]');
          if (!hero) throw new Error("Hero section not found on the landing page");

          // Only the hero goes on the card: drop the navbar and everything below.
          document.querySelector(".navbar")?.remove();
          document.querySelectorAll("footer, .theme-announcement-bar").forEach((el) => el.remove());
          for (const sibling of [...hero.parentElement.children]) {
            if (sibling !== hero) sibling.remove();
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
          const eyebrow = title?.previousElementSibling;
          const subtitle = title?.nextElementSibling;

          if (cardData.kind === "landing") {
            // Buttons mean nothing in a static image, and the lead paragraph is too
            // small to read in a link preview, so the card keeps the headline only.
            while (subtitle?.nextElementSibling) subtitle.nextElementSibling.remove();

            if (eyebrow && !eyebrow.textContent.startsWith("Charted Coding")) {
              const blink = eyebrow.firstElementChild;
              blink?.after(document.createTextNode("Charted Coding · "));
            }
            title.style.fontSize = "150px";
          } else {
            // Doc cards show only the eyebrow and the chapter/page title.
            while (title?.nextElementSibling) title.nextElementSibling.remove();

            if (eyebrow) {
              const blink = eyebrow.firstElementChild;
              eyebrow.textContent = "";
              if (blink) eyebrow.appendChild(blink);
              eyebrow.appendChild(document.createTextNode(cardData.eyebrow));
            }

            title.textContent = cardData.title;
            title.style.maxWidth = "100%";
            title.style.lineHeight = "0.96";

            // Shrink font size if needed so long titles stay above the voyage strip.
            let fontSize = 140;
            title.style.fontSize = `${fontSize}px`;
            while (fontSize > 56 && content.getBoundingClientRect().bottom > 425) {
              fontSize -= 4;
              title.style.fontSize = `${fontSize}px`;
            }
          }

          document.documentElement.style.overflow = "hidden";
          window.scrollTo(0, 0);
        },
        { html: initialBodyHTML, cardData: card },
      );

      await mkdir(dirname(card.outPath), { recursive: true });
      await page
        .locator('section[aria-labelledby="hero-title"]')
        .screenshot({ path: card.outPath });
    }
  } finally {
    await browser.close();
  }
}

async function compare(card) {
  const stale = "Social cards are out of date. Run `pnpm social-card` and commit the result.";
  try {
    await access(card.committedPath);
  } catch {
    console.error(`${stale}\nMissing committed card: ${card.committedPath}`);
    return false;
  }

  const expected = PNG.sync.read(await readFile(card.committedPath));
  const actual = PNG.sync.read(await readFile(card.outPath));

  if (expected.width !== actual.width || expected.height !== actual.height) {
    console.error(
      `${stale}\n[${card.id}] Size changed: ${expected.width}x${expected.height} -> ${actual.width}x${actual.height}`,
    );
    return false;
  }

  const { width, height } = expected;
  const diff = new PNG({ width, height });
  const diffPixels = pixelmatch(expected.data, actual.data, diff.data, width, height, {
    threshold: 0.1,
    includeAA: false,
  });
  const diffPercent = (diffPixels / (width * height)) * 100;
  const maxDiff = Number(args["max-diff"]);
  const summary = `${diffPixels} differing pixels (${diffPercent.toFixed(3)}%, max ${maxDiff}%)`;

  if (diffPercent <= maxDiff) {
    console.log(`[${card.id}] up to date: ${summary}`);
    return true;
  }

  const diffPath = resolve(dirname(card.outPath), `${card.id.replace(/\//g, "-")}-diff.png`);
  await writeFile(diffPath, PNG.sync.write(diff));
  console.error(`[${card.id}] ${stale}\n${summary}\nRendered: ${card.outPath}\nDiff: ${diffPath}`);
  return false;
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
