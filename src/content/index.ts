import type { PortfolioContent } from '../types/content'
import { productionContent } from './production'

/**
 * Single access point for content (ARCHITECTURE.md §3).
 *
 * Vite replaces import.meta.env.DEV with a constant and removes the dead
 * branch before resolving imports. Development content is therefore loaded
 * with a dynamic import: a static import would still add any assets it
 * imports to the production build, even though the code that uses them is
 * removed. Exclusion is verified against the real build output (§3.2).
 */
export const content: PortfolioContent = import.meta.env.DEV
  ? (await import('./development')).developmentContent
  : productionContent
