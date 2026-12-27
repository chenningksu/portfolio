/** Base for every content entry. Only approved entries may ship in production (NFR-009). */
export interface ContentEntry {
  readonly approved: boolean
}

/** Top-level page content shown by the application shell. */
export interface SiteContent extends ContentEntry {
  readonly heading: string
  readonly notice?: string
}
