import type { SiteContent } from '../../types/content'

/**
 * Development-only placeholder (CR-07). Imported only when import.meta.env.DEV
 * is true, so it must never appear in production build output (NFR-009).
 */
export const placeholderSite: SiteContent = {
  approved: false,
  heading: 'Portfolio — Under Development',
  notice: '[PLACEHOLDER] Development build only. Not included in production.',
}
