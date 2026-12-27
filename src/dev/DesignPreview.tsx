import { designPreview as content, type DesignPreviewContent } from '../content/placeholders/designPreview'
import './DesignPreview.css'

type SwatchKey = keyof DesignPreviewContent['colors']['labels']

/** Palette shown in the preview: CSS modifier and documented value per token. */
const SWATCHES: readonly { key: SwatchKey; modifier: string; value: string }[] = [
  { key: 'bg', modifier: 'bg', value: '#0B1120' },
  { key: 'surface', modifier: 'surface', value: '#162237' },
  { key: 'accent', modifier: 'accent', value: '#60A5FA' },
  { key: 'action', modifier: 'action', value: '#2563EB' },
  { key: 'text', modifier: 'text', value: '#F1F5F9' },
  { key: 'textSecondary', modifier: 'text-secondary', value: '#94A3B8' },
  { key: 'border', modifier: 'border', value: '#293548' },
  { key: 'borderStrong', modifier: 'border-strong', value: '#64748B' },
]

/**
 * Development-only showcase of the design tokens and base styles.
 * Loaded lazily from App only when import.meta.env.DEV is true, so neither
 * this component nor its CSS is part of production builds. Removed once real
 * sections exist (ARCHITECTURE.md §8, step 7 onward).
 */
export default function DesignPreview() {
  return (
    <section className="design-preview" aria-labelledby="design-preview-title">
      <header className="stack">
        <h2 id="design-preview-title">{content.title}</h2>
        <p className="design-preview__lead">{content.intro}</p>
      </header>

      <section className="design-preview__group stack" aria-labelledby="design-preview-typography">
        <h3 id="design-preview-typography">{content.typography.title}</h3>
        <ul className="design-preview__scale" role="list">
          {content.typography.scale.map(({ size, label }) => (
            <li key={size} className={`design-preview__scale-item design-preview__scale-item--${size}`}>
              {label}
            </li>
          ))}
        </ul>
        <p>{content.typography.body}</p>
        <p className="design-preview__secondary">{content.typography.secondary}</p>
        <p>
          {content.typography.linkPrefix}{' '}
          <a href="#design-preview-colors">{content.typography.linkText}</a>
        </p>
        <p>
          <small className="design-preview__secondary">{content.typography.small}</small>
        </p>
      </section>

      <section className="design-preview__group stack" aria-labelledby="design-preview-buttons">
        <h3 id="design-preview-buttons">{content.buttons.title}</h3>
        <div className="design-preview__actions">
          <a className="design-preview__button design-preview__button--primary" href="#design-preview-typography">
            {content.buttons.primary}
          </a>
          <a className="design-preview__button design-preview__button--secondary" href="#design-preview-surfaces">
            {content.buttons.secondary}
          </a>
        </div>
        <p className="design-preview__secondary">{content.buttons.hint}</p>
      </section>

      <section className="design-preview__group stack" aria-labelledby="design-preview-surfaces">
        <h3 id="design-preview-surfaces">{content.surfaces.title}</h3>
        <ul className="grid design-preview__cards" role="list">
          {content.surfaces.cards.map(({ title, text }) => (
            <li key={title} className="design-preview__card stack">
              <h4>{title}</h4>
              <p className="design-preview__secondary">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="design-preview__group stack" aria-labelledby="design-preview-colors">
        <h3 id="design-preview-colors">{content.colors.title}</h3>
        <ul className="grid design-preview__swatches" role="list">
          {SWATCHES.map(({ key, modifier, value }) => (
            <li key={key} className="design-preview__swatch">
              <span className={`design-preview__chip design-preview__chip--${modifier}`} aria-hidden="true" />
              <span>{content.colors.labels[key]}</span>
              <code className="design-preview__secondary">{value}</code>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
