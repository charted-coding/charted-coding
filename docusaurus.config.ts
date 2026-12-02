import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Charted Coding',
  tagline:
    'A methodology for cohesive software engineering teams building with AI agents.',
  favicon: 'img/logo.svg',

  future: {
    v4: true,
  },

  // TODO: set the production url once the domain is decided.
  url: 'https://charted-coding.example.com',
  baseUrl: '/',

  organizationName: 'marmicode',
  projectName: 'charted-coding',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap',
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Charted Coding',
      logo: {
        alt: 'Charted Coding compass',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
      },
      items: [
        {to: '/docs/why', label: 'Why', position: 'left'},
        {to: '/docs/principles', label: 'Principles', position: 'left'},
        {to: '/docs/practices', label: 'Practices', position: 'left'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Methodology',
          items: [
            {label: 'What is Charted Coding', to: '/docs/intro'},
            {label: 'Why Charted Coding', to: '/docs/why'},
            {label: 'Principles', to: '/docs/principles'},
            {label: 'Practices', to: '/docs/practices'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'Watch the talk', href: 'https://www.youtube.com/watch?v=8z9tUsSoros'},
            {label: 'Marmicode', href: 'https://marmicode.io'},
          ],
        },
      ],
      copyright: `Charted Coding · An open methodology by Marmicode · ${new Date().getFullYear()}`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
