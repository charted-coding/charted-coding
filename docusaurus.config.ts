import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Charted Coding",
  tagline: "A set of practices for software engineering crews.",
  favicon: "img/favicon.svg",

  future: {
    v4: true,
  },

  // Served by GitHub Pages under a custom domain (see static/CNAME).
  url: "https://chartedcoding.dev",
  baseUrl: "/",

  organizationName: "charted-coding",
  projectName: "charted-coding",
  trailingSlash: false,

  onBrokenLinks: "throw",

  markdown: {
    mermaid: true,
  },
  themes: ["@docusaurus/theme-mermaid"],

  plugins: [
    [
      // GitHub Pages can't do server-side redirects, so these are generated
      // as meta-refresh pages for old URLs already crawled by search engines.
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          { from: "/intro", to: "/what-is-charted-coding" },
          { from: "/why", to: "/why-charted-coding" },
        ],
      },
    ],
  ],

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  stylesheets: [
    "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  ],

  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
        googleTagManager: {
          containerId: "GTM-5HJL96Q3",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: "img/social-card.png",
    colorMode: {
      defaultMode: "dark",
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "Charted Coding",
      logo: {
        alt: "Charted Coding compass",
        src: "img/logo.svg",
        srcDark: "img/logo-dark.svg",
      },
      items: [
        { to: "/what-is-charted-coding", label: "What", position: "left" },
        { to: "/why-charted-coding", label: "Why", position: "left" },
        { to: "/principles", label: "Principles", position: "left" },
        { to: "/practices", label: "Practices", position: "left" },
        { to: "/glossary", label: "Glossary", position: "left" },
        {
          href: "https://github.com/charted-coding/charted-coding",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      copyright: `Charted Coding · Younes Jaaidi · ${new Date().getFullYear()}`,
    },
    mermaid: {
      theme: { light: "neutral", dark: "dark" },
      options: { flowchart: { wrappingWidth: 400 } },
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
