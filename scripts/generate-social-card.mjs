#!/usr/bin/env node
/**
 * Generates the social preview card (og:image / twitter:image) from the real
 * landing page hero, so the card always matches the site's text and artwork.
 *
 * Usage:
 *   pnpm social-card                 # build, serve, capture into static/img/social-card.png
 *   pnpm social-card --skip-build    # reuse the existing ./build
 *   pnpm social-card --url http://localhost:3000/   # capture a running dev server
 *   pnpm social-card --check         # CI: fail if the committed card is stale
 *
 * Commit the generated image: it lives in static/, so the next build ships it.
 *
 * Rendering happens in the official Playwright Docker image (matching the
 * installed Playwright version) so the output is pixel-identical on every
 * machine with the same CPU architecture: macOS and Linux anti-alias text and
 * curves differently, which would make --check fail for no reason. CI runs on
 * arm64 to match Apple Silicon. Pass --no-docker to render with the local
 * browser instead (output is then not comparable with CI).
 *
 * --check renders to build/social-card-check/ and compares with the committed
 * card; on mismatch it writes diff.png there and exits 1.
 */
import { spawn, spawnSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, relative, resolve } from "node:path";
import { parseArgs } from "node:util";
import pixelmatch from "pixelmatch";
import { chromium } from "playwright";
import { PNG } from "pngjs";

const WIDTH = 1200;
const HEIGHT = 630;
const PORT = 3456;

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
const committedPath = resolve(args.out);
const outPath = args.check ? resolve("build/social-card-check/actual.png") : committedPath;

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
    await capture(url, outPath);
    if (args.check) {
      process.exitCode = (await compare(committedPath, outPath)) ? 0 : 1;
    } else {
      console.log(`Social card written to ${outPath}`);
    }
  }
} finally {
  if (server) {
    // Kill the whole process group (pnpm -> docusaurus).
    process.kill(-server.pid, "SIGTERM");
  }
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
    relative(cwd, committedPath),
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

async function capture(pageUrl, path) {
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

async function compare(expectedPath, actualPath) {
  const expected = PNG.sync.read(await readFile(expectedPath));
  const actual = PNG.sync.read(await readFile(actualPath));
  const stale = "The social card is out of date. Run `pnpm social-card` and commit the result.";

  if (expected.width !== actual.width || expected.height !== actual.height) {
    console.error(
      `${stale}\nSize changed: ${expected.width}x${expected.height} -> ${actual.width}x${actual.height}`,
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
    console.log(`Social card is up to date: ${summary}`);
    return true;
  }

  const diffPath = resolve(dirname(actualPath), "diff.png");
  await writeFile(diffPath, PNG.sync.write(diff));
  console.error(`${stale}\n${summary}\nRendered: ${actualPath}\nDiff: ${diffPath}`);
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
