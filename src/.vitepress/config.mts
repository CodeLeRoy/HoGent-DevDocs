import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/HoGent-DevDocs/',
  title: 'HoGent DevDocs',
  description: 'Kennisbank Graduaat Programmeren — HoGent',
  lang: 'nl-BE',
  themeConfig: {
    search: {
      provider: 'local'
    },
    nav: [
      { text: 'Begrippen (A-Z)', link: '/content/begrippen/' },
      { text: 'Cross-Course', link: '/content/cross-course/' },
      { text: 'Errors Eerste Hulp', link: '/content/errors/' },
      { text: 'Starter-Kits', link: '/content/starter-kits/' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/' }
    ]
  }
})