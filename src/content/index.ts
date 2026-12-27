import type { SiteContent } from '../types/content'
import { placeholderSite } from './placeholders/site'
import { productionSite } from './site'

/**
 * Single access point for content. Vite replaces import.meta.env.DEV with a
 * constant, so production builds drop the placeholder branch. Exclusion is
 * still verified against the real build output (ARCHITECTURE.md §3.2).
 */
export const site: SiteContent = import.meta.env.DEV ? placeholderSite : productionSite
