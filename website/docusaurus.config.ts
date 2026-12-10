import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';

// Set in CI: SITE_URL (e.g. https://<name>.azurestaticapps.net or a custom domain)
// and APPINSIGHTS_CONNECTION_STRING (client-side, not a secret).
const siteUrl = process.env.SITE_URL ?? 'https://localhost';

const config: Config = {
  title: 'Frontier Platform',
  tagline: 'Governed Azure platforms where coding agents and Foundry agents ship through eval-gated pipelines.',
  url: siteUrl,
  baseUrl: '/',
  trailingSlash: false,
  organizationName: 'JonasCordsen',
  projectName: 'frontier-platform',

  onBrokenLinks: 'throw',
  markdown: {
    mermaid: true,
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
  i18n: { defaultLocale: 'en', locales: ['en'] },

  customFields: {
    appInsightsConnectionString: process.env.APPINSIGHTS_CONNECTION_STRING ?? '',
  },
  clientModules: ['./src/clientModules/appInsights.ts'],

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/JonasCordsen/frontier-platform/edit/main/website/',
          showLastUpdateTime: true,
        },
        blog: {
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          feedOptions: { type: ['rss', 'atom'], xslt: true },
          editUrl: 'https://github.com/JonasCordsen/frontier-platform/edit/main/website/',
          onInlineTags: 'warn',
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: { customCss: './src/css/custom.css' },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: 'Frontier Platform',
      items: [
        { to: '/blog', label: 'Blog', position: 'left' },
        { type: 'docSidebar', sidebarId: 'talks', label: 'Talks', position: 'left' },
        { type: 'docSidebar', sidebarId: 'patterns', label: 'Patterns', position: 'left' },
        { to: '/docs/activity', label: 'Activity', position: 'left' },
        { to: '/about', label: 'About', position: 'right' },
        { href: 'https://github.com/JonasCordsen/frontier-platform', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Content',
          items: [
            { label: 'Blog', to: '/blog' },
            { label: 'Talks', to: '/docs/talks' },
            { label: 'Patterns', to: '/docs/patterns' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'RSS', href: `${siteUrl}/blog/rss.xml` },
            { label: 'GitHub', href: 'https://github.com/JonasCordsen' },
          ],
        },
      ],
      copyright:
        'Views are my own. Examples are built in a personal lab tenant and contain no customer or employer-confidential material.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bicep', 'powershell', 'yaml', 'json', 'bash'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
