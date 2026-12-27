import type { ContentEntry } from '../../types/content'

/**
 * Development-only sample text for the design system preview (CR-07).
 * Fictional and generic; contains no professional content. Never shipped
 * in production builds (NFR-009), which check-dist.mjs verifies.
 */
export interface DesignPreviewContent extends ContentEntry {
  readonly title: string
  readonly intro: string
  readonly typography: {
    readonly title: string
    readonly scale: readonly { readonly size: '4xl' | '3xl' | '2xl' | 'xl' | 'lg'; readonly label: string }[]
    readonly body: string
    readonly secondary: string
    readonly linkPrefix: string
    readonly linkText: string
    readonly small: string
  }
  readonly buttons: {
    readonly title: string
    readonly primary: string
    readonly secondary: string
    readonly hint: string
  }
  readonly surfaces: {
    readonly title: string
    readonly cards: readonly { readonly title: string; readonly text: string }[]
  }
  readonly colors: {
    readonly title: string
    /** Display labels only. Token names and values live in the component. */
    readonly labels: {
      readonly bg: string
      readonly surface: string
      readonly accent: string
      readonly action: string
      readonly text: string
      readonly textSecondary: string
      readonly border: string
      readonly borderStrong: string
    }
  }
}

export const designPreview: DesignPreviewContent = {
  approved: false,
  title: 'Design system preview',
  intro:
    '[PLACEHOLDER] Development build only. Sample text for reviewing typography, color, spacing and layout. Not part of the production site.',
  typography: {
    title: 'Typography',
    scale: [
      { size: '4xl', label: 'Display heading sample' },
      { size: '3xl', label: 'Section heading sample' },
      { size: '2xl', label: 'Large heading sample' },
      { size: 'xl', label: 'Subsection heading sample' },
      { size: 'lg', label: 'Lead paragraph sample' },
    ],
    body:
      'Body text sample. Lines are limited to a comfortable reading length, and spacing follows the shared token scale so every section keeps a consistent rhythm.',
    secondary: 'Secondary text sample for supporting details and metadata.',
    linkPrefix: 'Inline link sample:',
    linkText: 'jump to the color palette',
    small: 'Small text sample for captions and fine print.',
  },
  buttons: {
    title: 'Buttons',
    primary: 'Primary action',
    secondary: 'Secondary action',
    hint: 'Press Tab to move between controls and see the focus indicator.',
  },
  surfaces: {
    title: 'Surfaces and layout',
    cards: [
      { title: 'Surface sample one', text: 'Cards use the surface color, a subtle border and the shared radius and padding tokens.' },
      { title: 'Surface sample two', text: 'The grid places as many columns as fit, collapsing to one column on narrow screens.' },
      { title: 'Surface sample three', text: 'Spacing between cards and sections comes from the same token scale.' },
    ],
  },
  colors: {
    title: 'Color palette',
    labels: {
      bg: 'Page background color',
      surface: 'Card surface color',
      accent: 'Primary accent color',
      action: 'Primary action color',
      text: 'Primary text color',
      textSecondary: 'Secondary text color',
      border: 'Decorative border color',
      borderStrong: 'Strong border color',
    },
  },
}
