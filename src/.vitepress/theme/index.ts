import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import CatalogTable from './components/CatalogTable.vue'
import PageBadges from './components/PageBadges.vue'
import './custom.css'

const theme: Theme = {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => {
        return h(PageBadges)
      }
    })
  },
  enhanceApp: ({ app }) => {
    app.component('CatalogTable', CatalogTable)
  }
}

export default theme
