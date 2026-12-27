import './SkipLink.css'

/** First focusable element; moves focus to <main id="main" tabindex="-1"> (FR-013 AC2). */
export function SkipLink() {
  return (
    <a className="skip-link" href="#main">
      Skip to main content
    </a>
  )
}
