// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'OnDemand3D™ Manual',
  tagline: 'Comprehensive 3D Dental Imaging Software Guide',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://cybermed-sw.github.io',
  baseUrl: '/testRelease/',

  // GitHub pages deployment config.
  organizationName: 'CYBERMED-SW',
  projectName: 'testRelease',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  onBrokenAnchors: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ko'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
      ko: {
        label: '한국어',
        direction: 'ltr',
        htmlLang: 'ko-KR',
      },
    },
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/CYBERMED-SW/testRelease/tree/master/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: 'OnDemand3D™',
        logo: {
          alt: 'OnDemand3D Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentation',
          },
          {
            type: 'localeDropdown',
            position: 'right',
          },
          {
            href: 'https://github.com/CYBERMED-SW/testRelease',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Introduction',
                to: '/01-Introduction',
              },
              {
                label: 'Installation',
                to: '/02-Installation',
              },
              {
                label: 'Dental Module',
                to: '/06-Dental',
              },
            ],
          },
          {
            title: 'Cybermed',
            items: [
              {
                label: 'Official Website',
                href: 'http://www.cybermed.co.kr',
              },
              {
                label: 'In2Guide Service',
                href: 'http://www.in2guide.com',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Cybermed Inc. All rights reserved.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
