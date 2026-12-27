/** Base for every content entry. Only approved entries may ship in production (NFR-009). */
export interface ContentEntry {
  readonly approved: boolean
}

/** Application shell content: fallback heading and an optional development notice. */
export interface SiteContent extends ContentEntry {
  readonly heading: string
  readonly notice?: string
}

/** An image imported through Vite, with intrinsic dimensions to prevent layout shift (NFR-002). */
export interface ImageAsset {
  readonly src: string
  readonly alt: string
  readonly width: number
  readonly height: number
}

/** Owner identity shown in the hero, header and footer (FR-002, FR-012). */
export interface Profile extends ContentEntry {
  readonly name: string
  readonly title: string
  readonly introduction: string
  readonly headshot?: ImageAsset
}

/** About section text (FR-003). Each string is one paragraph. */
export interface AboutContent extends ContentEntry {
  readonly paragraphs: readonly string[]
}

/**
 * A professional position (FR-007). Years only. Without `endYear` the role is
 * current ("Present"); equal start and end years show a single year.
 */
export interface ExperienceEntry extends ContentEntry {
  readonly id: string
  readonly role: string
  /**
   * Owner-approved generic organization description (FR-007 AC2), e.g.
   * "Public Water Utility". Employer names are not published.
   */
  readonly organization: string
  readonly startYear: number
  readonly endYear?: number
  readonly highlights: readonly string[]
}

/** A labelled fact about an education entry, e.g. "Expected graduation". */
export interface EducationDetail {
  readonly label: string
  readonly value: string
}

/** Education entry (FR-009); also highlighted in the About section. */
export interface EducationEntry extends ContentEntry {
  readonly institution: string
  readonly degree: string
  readonly details: readonly EducationDetail[]
}

/** External professional profile link (FR-011). `label` is the full accessible name. */
export interface ProfileLink extends ContentEntry {
  readonly id: string
  readonly label: string
  readonly href: string
}

/**
 * Everything the page renders. Optional or empty parts mean "no approved
 * content", and the matching section and nav link are omitted (FR-013).
 */
export interface PortfolioContent {
  readonly site: SiteContent
  readonly profile?: Profile
  readonly about?: AboutContent
  /** Most recent first (FR-007 AC3). */
  readonly experience: readonly ExperienceEntry[]
  readonly education: readonly EducationEntry[]
  readonly links: readonly ProfileLink[]
}
