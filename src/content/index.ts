import type { SiteContent } from '../types/content'
import { placeholderSite } from './placeholders/site'

/**
 * Generic production shell heading. Contains no personal or professional
 * content; it is replaced by owner-approved content in later steps.
 */
const productionSite: SiteContent = {
  approved: true,
  heading: 'Portfolio',
}

/**
 * Single access point for content. Vite replaces import.meta.env.DEV with a
 * constant, so production builds drop the placeholder branch. Exclusion is
 * still verified against the real build output (ARCHITECTURE.md §3.2).
 */
export const site: SiteContent = import.meta.env.DEV ? placeholderSite : productionSite
