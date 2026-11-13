import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// The project's website: the landing page at the root, the documentation below /docs.
// The app (app.ragbag.dev) and self-hosted instances know nothing of it.
const app = 'https://app.ragbag.dev';
const repo = 'https://github.com/Serbroda/ragbag';

const config: Config = {
  title: 'Ragbag',
  tagline: 'Links for you and your people',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://ragbag.dev',
  baseUrl: '/',
  // /docs/api/ is docs/api/index.html: every static file server finds it without extra rules
  trailingSlash: true,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {onBrokenMarkdownLinks: 'throw'},
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  customFields: {app, repo},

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
    image: 'img/og-image.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Ragbag',
      logo: {
        alt: 'Ragbag',
        src: 'img/logo.svg',
      },
      items: [
        {type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs'},
        {href: repo, label: 'GitHub', position: 'right'},
        {href: app, label: 'Open app', position: 'right', className: 'navbar-app-link'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Ragbag',
          items: [
            {label: 'Open app', href: app},
            {label: 'Docs', to: '/docs'},
            {label: 'Self-hosting', to: '/docs/self-hosting/installation'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'GitHub', href: repo},
            {label: 'Issues', href: `${repo}/issues`},
            {label: 'Releases', href: `${repo}/tags`},
          ],
        },
        {
          title: 'Legal',
          items: [
            {label: 'Imprint', href: `${app}/legal/imprint`},
            {label: 'Privacy policy', href: `${app}/legal/privacy`},
          ],
        },
      ],
      copyright: 'Ragbag is open source under the MIT License.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'ini'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
