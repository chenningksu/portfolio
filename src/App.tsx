import { content } from './content'
import { Footer } from './layout/Footer'
import { Header } from './layout/Header'
import { SkipLink } from './layout/SkipLink'
import { getNavItems, getVisibleSections } from './sections/sectionConfig'
import './App.css'

function App() {
  const sections = getVisibleSections(content)
  const visibleSectionIds = new Set(sections.map((section) => section.id))
  const ownerName = content.profile?.name

  return (
    <>
      <SkipLink />
      <Header brand={ownerName ?? content.site.heading} navItems={getNavItems(content)} />
      <main id="main" tabIndex={-1}>
        {content.site.notice && (
          <div className="container">
            <p className="dev-notice">{content.site.notice}</p>
          </div>
        )}
        {/* Without an approved hero, the shell keeps the page's single <h1>. */}
        {!visibleSectionIds.has('hero') && (
          <div className="section">
            <div className="container">
              <h1>{content.site.heading}</h1>
            </div>
          </div>
        )}
        {sections.map(({ id, title, component: SectionComponent }) => (
          <SectionComponent
            key={id}
            id={id}
            title={title}
            content={content}
            visibleSectionIds={visibleSectionIds}
          />
        ))}
      </main>
      {ownerName && <Footer ownerName={ownerName} links={content.links} />}
    </>
  )
}

export default App
