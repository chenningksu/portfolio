import { lazy, Suspense } from 'react'
import { site } from './content'

/**
 * Development-only design system preview. In production builds the condition
 * is the constant `false`, so this lazy import and its chunk are removed.
 * check-dist.mjs verifies that none of its text reaches dist/.
 */
const DesignPreview = import.meta.env.DEV ? lazy(() => import('./dev/DesignPreview')) : null

function App() {
  return (
    <main id="main" tabIndex={-1} className="section">
      <div className="container">
        <div className="stack">
          <h1>{site.heading}</h1>
          {site.notice && <p>{site.notice}</p>}
        </div>
        {DesignPreview && (
          <Suspense fallback={null}>
            <DesignPreview />
          </Suspense>
        )}
      </div>
    </main>
  )
}

export default App
