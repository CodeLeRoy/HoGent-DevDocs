import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import CatalogTable from './components/CatalogTable.vue'

const theme: Theme = {
  extends: DefaultTheme,
  enhanceApp: ({ app }) => {
    app.component('CatalogTable', CatalogTable)
  }
}

export default theme
