// @ts-check
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'fmicon + Docusaurus',
  tagline: 'Icons in MDX and the navbar',
  url: 'https://example.com',
  baseUrl: '/',
  organizationName: 'fmicon',
  projectName: 'fmicon-docusaurus-example',
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'en', locales: ['en'] },
  presets: [
    [
      'classic',
      {
        docs: { sidebarPath: './sidebars.js' },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'fmicon',
      items: [
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Guide' },
        // Custom navbar item rendering an fmicon-react icon (see
        // src/theme/NavbarItem/ComponentTypes.js).
        { type: 'custom-fmicon', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [{ title: 'Docs', items: [{ label: 'Guide', to: '/docs/intro' }] }],
      copyright: 'fmicon Docusaurus example',
    },
  },
};
export default config;
