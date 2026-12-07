import { createContentLoader } from 'vitepress'
import {
  transformCatalogPages,
  type ContentItem,
  type SemesterCode
} from '../../.vitepress/theme/catalogLoader'

export type { ContentItem, SemesterCode }

declare const data: ContentItem[]
export { data }

export default createContentLoader('content/werkwijzers/**/*.md', {
  includeSrc: true,
  transform: (rawData) => {
    return transformCatalogPages(rawData)
  }
})
