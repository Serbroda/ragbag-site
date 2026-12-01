import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import type {ScalarOptions} from '@scalar/docusaurus';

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

  plugins: [
    [
      // The API reference from static/openapi.yaml (npm run sync-api), read only: trying requests against an
      // instance would need its CORS_ALLOWED_ORIGINS and people's tokens typed into a website
      '@scalar/docusaurus',
      {
        label: 'API reference',
        route: '/api/reference',
        showNavLink: false,
        // Pinned instead of the latest release the plugin loads by default
        cdn: 'https://cdn.jsdelivr.net/npm/@scalar/api-reference@1.76.3',
        configuration: {
          url: '/openapi.yaml',
          hideTestRequestButton: true,
          hideClientButton: true,
          hideModels: true,
          defaultHttpClient: {targetKey: 'shell', clientKey: 'curl'},
          // Neither Scalar's own toolbar (SDKs, deploying) nor its AI chat
          showDeveloperTools: 'never',
          agent: {disabled: true},
          metaData: {title: 'API reference · Ragbag'},
        },
      } satisfies ScalarOptions,
    ],
  ],

  themeConfig: {
    image: 'img/og-image.png',
    // Next to what Docusaurus writes per page (title, description, canonical address, og:image)
    metadata: [
      {property: 'og:site_name', content: 'Ragbag'},
      {property: 'og:type', content: 'website'},
      {property: 'og:image:width', content: '1200'},
      {property: 'og:image:height', content: '630'},
      {property: 'og:image:alt', content: 'Ragbag – links for you and your people'},
    ],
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
        {to: '/api/reference', label: 'API', position: 'left'},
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
