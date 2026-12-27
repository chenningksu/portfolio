import type { PortfolioContent } from '../types/content'
import { placeholderSite } from './placeholders/site'
import { productionContent } from './production'

/**
 * Development-only content: approved content plus fictional placeholders
 * (CR-07). Loaded by content/index.ts through a dynamic import inside an
 * import.meta.env.DEV branch, so production builds never resolve this module
 * or anything it imports, including image assets (ARCHITECTURE §3.2).
 */
export const developmentContent: PortfolioContent = {
  ...productionContent,
  site: placeholderSite,
}
