# Software Requirements: Professional Portfolio Website

| Field | Value |
|---|---|
| Document status | **Approved — Implementation Baseline** |
| Version | 1.2 |
| Date | 2026-11-29 |
| Production URL | https://christopher-henning.com |
| Repository | `chenningksu/portfolio` (public) |
| Development branch | `feature/portfolio-homepage` |
| Governing instructions | [CLAUDE.md](../CLAUDE.md) |

---

## 1. Introduction

### 1.1 Purpose
This document defines the requirements for the initial release (v1.0) of the owner's professional portfolio website. It is the reference for implementation, review, and acceptance testing.

### 1.2 Project objectives
| ID | Objective |
|---|---|
| OBJ-01 | Support software engineering job applications with a professional portfolio website. |
| OBJ-02 | Demonstrate enterprise software development, systems administration, automation, API integration, and technical problem-solving. |
| OBJ-03 | Present the owner as an experienced technology professional, not an entry-level student. |
| OBJ-04 | Demonstrate a professional AI-assisted software development workflow. |
| OBJ-05 | Maintain zero additional hosting costs. |

### 1.3 Target audience
- Technical recruiters
- Software engineering hiring managers
- Engineering teams
- Enterprise technology organizations
- Potential professional collaborators

**Implication:** on the first screen, a visitor should immediately be able to identify the owner's professional identity and core strengths. The flagship project must be easy to discover through a prominent call to action; it does not need to appear in full above the fold. Contact and résumé links should be reachable within one navigation action.

### 1.4 Conventions
**Priority** (MoSCoW):
- **Must:** required for v1.0 release.
- **Should:** expected for v1.0; may be deferred with owner approval.
- **Could:** desirable; included if time allows.

**Content status:**
- **⚠ Pending owner approval:** content or assets that must be supplied or verified by the owner before publication. Placeholders must be clearly marked and must never be presented as real information.
- **✅ Approved:** the owner has approved publication of the content; the specific approved items are recorded in §4.4.
- **◐ Partially approved:** some items are approved (§4.4); the rest remain pending.

**Viewport ranges** used in acceptance criteria:
| Name | Width |
|---|---|
| Mobile | 320–767 px |
| Tablet | 768–1023 px |
| Desktop | ≥ 1024 px |

---

## 2. Functional requirements

| ID | Requirement | Priority | Content status |
|---|---|---|---|
| FR-001 | Responsive header and navigation | Must | — |
| FR-002 | Hero section | Must | ✅ Approved |
| FR-003 | About section | Must | ✅ Approved |
| FR-004 | Featured projects section | Must | ⚠ Pending |
| FR-005 | AdminPortal flagship project | Must | ⚠ Pending |
| FR-006 | Additional project cards | Should | ⚠ Pending |
| FR-007 | Professional experience section | Must | ✅ Approved |
| FR-008 | Technical skills by category | Must | ⚠ Pending |
| FR-009 | Education and academic accomplishments | Must | ◐ Partially approved |
| FR-010 | Résumé access | Should | ⚠ Pending |
| FR-011 | Contact section | Must | ◐ Partially approved |
| FR-012 | Footer | Must | ✅ Approved |
| FR-013 | Accessible anchor-based navigation | Must | — |
| FR-014 | Responsive mobile navigation | Must | — |

### FR-001 — Responsive header and navigation
The site shall display a header containing the owner's name (linking to the top of the page) and navigation links to each primary section.

**Acceptance criteria**
1. The header is rendered inside a `<header>` element and the links inside a `<nav>` with an accessible name (e.g., `aria-label="Primary"`).
2. Navigation links exist for every primary section present on the page (About, Projects, Experience, Skills, Education, Contact).
3. When the full set of links fits comfortably on one line, without wrapping, truncation, or overlapping, all links are visible without opening a menu. This is expected at desktop widths.
4. When the links cannot fit comfortably, the navigation collapses into the menu described in FR-014. The collapse point is set by the content, not by a fixed device category, so tablet widths may show either layout.
5. The header remains usable at 320 px width without horizontal scrolling.

### FR-002 — Hero section
The first section shall present the owner's professional name, professional title, a short introduction, and calls to action.

**Acceptance criteria**
1. Contains exactly one `<h1>` on the page, holding the owner's name.
2. Displays a professional title and an introduction of no more than ~60 words.
3. Provides at least two calls to action (e.g., "View projects" linking to `#projects` and "Contact" linking to `#contact`).
4. The name, title, and calls to action are visible without scrolling at 1280 × 720 and 375 × 667.

**✅ Approved (2026-12-26, §4.4):** display name, professional title, introduction text, profile photo.

### FR-003 — About section
The site shall include an About section describing the owner's professional background, emphasizing the areas in §4.

**Acceptance criteria**
1. Section has `id="about"` and a visible `<h2>` heading.
2. Text is loaded from a typed content file, not hard-coded in the component (see NFR-009).
3. All statements are approved by the owner before release.

**✅ Approved (2026-12-26, §4.4):** the three About paragraphs, including the AdminPortal name.

### FR-004 — Featured projects section
The site shall include a Projects section that presents the flagship project prominently, followed by additional projects.

**Acceptance criteria**
1. Section has `id="projects"` and a visible `<h2>` heading.
2. The flagship project (FR-005) appears first and is visually distinguished from other project cards.
3. Projects are rendered from a typed array in a content file; adding a project requires no component changes.

### FR-005 — AdminPortal flagship project
AdminPortal shall be presented as the featured application, as a case study.

**Acceptance criteria**
1. Displays the project name, a summary, the problem it addresses, the owner's role, and the technologies used.
2. Includes links to a public repository or demo **only** if the owner has approved them; otherwise no link is shown.
3. Contains no proprietary source code, internal hostnames, IP addresses, network diagrams, production screenshots, or confidential operational details.
4. Any screenshots or diagrams use sanitized or fictional data and are approved by the owner.
5. The section is not published until the owner approves the case study text.

**⚠ Pending owner approval:** the whole AdminPortal case study (description, features, role, technologies, images, links).

### FR-006 — Additional project cards
The site shall display additional projects as cards using only verified project information.

**Acceptance criteria**
1. Each card shows a title, short description, technology tags, and optional approved links.
2. Each external link opens in a new tab with `rel="noopener noreferrer"` and indicates that it opens externally (visually and for assistive technology).
3. Cards lay out in one column on mobile and multiple columns on tablet and desktop.
4. No card is published with unverified information.

**⚠ Pending owner approval:** list of projects and their details.

### FR-007 — Professional experience section
The site shall list professional experience in reverse chronological order.

**Acceptance criteria**
1. Section has `id="experience"` and a visible `<h2>` heading.
2. Each entry shows role, organization (or an approved generic description), dates, and a summary of responsibilities.
3. Entries are sorted most recent first.
4. No employer-confidential information is included.

**✅ Approved (§4.4):** three roles with approved generic organization descriptions, years and summary highlights. By owner decision, **employer names are not published**; AC2 is met with the approved generic descriptions.

### FR-008 — Technical skills by category
The site shall present technical skills grouped by category.

**Acceptance criteria**
1. Section has `id="skills"` and a visible `<h2>` heading.
2. Skills are grouped under category headings (for example: Languages, Backend, Frontend, Infrastructure & Automation, Security, Industrial Control / SCADA). Final categories are set by the owner.
3. Skills are rendered from a typed content file.
4. No skill proficiency percentages or ratings are shown unless the owner approves them.

**⚠ Pending owner approval:** categories and skill list.

### FR-009 — Education and academic accomplishments
The site shall present education and academic accomplishments.

**Acceptance criteria**
1. Section has `id="education"` and a visible `<h2>` heading.
2. Each entry shows the institution, degree or program, and status or dates as approved.
3. Accomplishments and certifications are listed only if verified by the owner.

**✅ Approved (2026-12-26, §4.4):** Kennesaw State University, the Bachelor of Science in Information Technology with the Enterprise Systems concentration, expected graduation Spring 2027, cumulative GPA 3.81.
**⚠ Pending owner approval:** all other academic accomplishments, honors, coursework and certifications.

### FR-010 — Résumé access
The site shall provide access to the owner's résumé once an approved résumé is available.

**Acceptance criteria**
1. Until an approved résumé exists, no résumé link is shown (no broken or placeholder link).
2. Once approved, a "Résumé" link is available from the hero or contact section and opens or downloads a PDF.
3. The link text identifies the file type (e.g., "Résumé (PDF)").
4. The published résumé contains no home address or other personal details the owner has not approved.

**⚠ Pending owner approval:** résumé document and the personal details it contains.

### FR-011 — Contact section
The site shall provide a contact section with approved professional links.

**Acceptance criteria**
1. Section has `id="contact"` and a visible `<h2>` heading.
2. Displays only owner-approved links (e.g., LinkedIn, GitHub, professional email).
3. No contact form is included (see §7).
4. Each link has a descriptive accessible name (e.g., "GitHub profile", not "Click here").

**✅ Approved (2026-12-26, §4.4):** LinkedIn and GitHub profile links.
**⚠ Pending owner approval:** any other contact links or addresses (for example, email), and the Contact section itself.

### FR-012 — Footer
The site shall include a footer.

**Acceptance criteria**
1. Rendered in a `<footer>` element.
2. Contains a copyright notice with the owner's name and the current year.
3. May repeat the approved professional links from FR-011.

**✅ Approved (2026-12-26, §4.4):** copyright notice "© {current year} Christopher Henning".

### FR-013 — Accessible anchor-based navigation
In-page navigation shall use anchor links to section IDs.

**Acceptance criteria**
1. Every navigation link targets an existing section `id`; no link is broken.
2. A "Skip to main content" link is the first focusable element and moves focus to `<main>`.
3. When a section is reached through a link, its heading is not hidden behind the header (e.g., by using `scroll-margin-top`).
4. Navigation works with JavaScript-driven smooth scrolling disabled and respects NFR-005.
5. The URL hash updates to the selected section, so links to sections (e.g., `/#projects`) can be shared.

### FR-014 — Responsive mobile navigation
Whenever the full navigation cannot fit comfortably (see FR-001), it shall collapse into an accessible menu.

**Acceptance criteria**
1. The menu button is shown whenever the navigation is collapsed, at all mobile widths and at any wider width where the full navigation does not fit comfortably. It is hidden when the full navigation is displayed.
2. The button is a `<button>` with an accessible name and `aria-expanded` that reflects the menu state, and `aria-controls` referencing the menu.
3. The menu opens and closes by mouse, touch, Enter, and Space.
4. Pressing Escape closes the menu and returns focus to the menu button.
5. Selecting a link closes the menu and moves to the target section.
6. Touch targets for the menu button and menu links are at least **44 × 44 CSS px** where practical.
7. No target is ever smaller than 24 × 24 CSS px or lacks the required spacing, so WCAG 2.2 AA (2.5.8 Target Size, Minimum) is always met.

---

## 3. Nonfunctional requirements

| ID | Category | Requirement | Priority |
|---|---|---|---|
| NFR-001 | Design | Modern dark theme with blue accents | Must |
| NFR-002 | Responsiveness | Responsive desktop, tablet, and mobile layouts | Must |
| NFR-003 | Accessibility | WCAG 2.2 AA target | Must |
| NFR-004 | Accessibility | Keyboard navigation and visible focus indicators | Must |
| NFR-005 | Accessibility | Reduced motion support | Must |
| NFR-006 | Accessibility / SEO | Semantic HTML | Must |
| NFR-007 | Maintainability | Strongly typed TypeScript | Must |
| NFR-008 | Maintainability | Reusable React components | Must |
| NFR-009 | Maintainability | Content separated from presentation | Must |
| NFR-010 | Performance | Optimized production assets | Must |
| NFR-011 | SEO | SEO metadata and canonical URL | Must |
| NFR-012 | Security | Secure handling of public content | Must |
| NFR-013 | Maintainability / Security | No unnecessary third-party dependencies | Must |
| NFR-014 | Cost | No additional hosting costs | Must |
| NFR-015 | Quality | Automated testing and continuous integration | Must |

### NFR-001 — Modern dark theme with blue accents
**Acceptance criteria**
1. All colors, spacing, and type sizes are defined as CSS custom properties (design tokens) in one stylesheet.
2. The default theme uses a dark background with blue as the primary accent color.
3. All text and UI color pairs meet NFR-003 contrast ratios.
4. No hard-coded color values appear in component stylesheets outside the token file.

### NFR-002 — Responsive layouts
**Acceptance criteria**
1. The layout is verified at 320, 375, 768, 1024, 1280, and 1920 px widths.
2. No horizontal scrolling occurs at any width ≥ 320 px (WCAG 1.4.10 Reflow).
3. Content remains readable and functional at 200% browser zoom.
4. Images scale within their containers and declare `width`/`height` (or `aspect-ratio`) to prevent layout shift.

### NFR-003 — WCAG 2.2 AA accessibility
**Acceptance criteria**
1. An automated axe-core scan (e.g., the axe DevTools extension or Lighthouse) reports **zero** serious or critical violations.
2. The Lighthouse Accessibility score is ≥ 95 on mobile and desktop.
3. Text contrast is ≥ 4.5:1 (normal text) and ≥ 3:1 (large text, UI components, focus indicators).
4. All meaningful images have descriptive `alt` text; decorative images use `alt=""`.
5. A manual screen reader check (NVDA or Windows Narrator) confirms headings, landmarks, links, and the mobile menu are announced correctly.
6. A manual review checks the WCAG 2.2 AA success criteria that automated tools cannot fully evaluate, including keyboard operation, focus order and visibility, meaningful alt text, reflow, and target size.

> **Note:** Automated Lighthouse and axe results support accessibility validation but do **not** on their own establish WCAG 2.2 AA conformance. Automated tools detect only a subset of WCAG issues. Conformance is claimed only after the automated checks (criteria 1–2) and the manual checks (criteria 3–6) have all passed.

### NFR-004 — Keyboard navigation and visible focus
**Acceptance criteria**
1. Every interactive element can be reached and operated with Tab, Shift+Tab, Enter, Space, and Escape (where applicable).
2. Focus order follows the visual reading order.
3. Every focusable element shows a visible focus indicator with ≥ 3:1 contrast against adjacent colors; `outline: none` is never used without a replacement.
4. A focused element is never fully hidden by the sticky header or other content (WCAG 2.4.11).
5. There are no keyboard traps.

### NFR-005 — Reduced motion support
**Acceptance criteria**
1. When the OS setting `prefers-reduced-motion: reduce` is enabled, smooth scrolling, transitions, and animations are disabled or reduced to simple opacity changes.
2. No content flashes more than three times per second.
3. No information is conveyed only through animation.

### NFR-006 — Semantic HTML
**Acceptance criteria**
1. The page uses `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` landmarks.
2. Exactly one `<h1>`; heading levels do not skip (h1 → h2 → h3).
3. Interactive controls use native elements (`<a>` for navigation, `<button>` for actions); no clickable `<div>`s.
4. `<html lang="en">` is set.

### NFR-007 — Strongly typed TypeScript
**Acceptance criteria**
1. `npm run build` (which runs `tsc -b`) completes with zero type errors.
2. `strict` mode is enabled in the application TypeScript configuration.
3. No explicit `any` in application code; any exception is justified in a code comment.
4. Content data structures are described by exported TypeScript interfaces or types.

### NFR-008 — Reusable React components
**Acceptance criteria**
1. Only functional components are used.
2. Repeated UI patterns (section heading, project card, external link, tag) are each implemented once and reused.
3. Components receive data through typed props and contain no hard-coded professional content.
4. `npm run lint` reports zero errors.

### NFR-009 — Content separated from presentation
**Acceptance criteria**
1. All professional content (profile, projects, experience, skills, education, links) lives in typed files under `src/content/`.
2. Changing content requires editing only `src/content/` files, with no component changes.
3. Unapproved professional content is **not** included in the production website or in the production build output (`dist/`). It is not merely hidden or marked.
4. Content entries carry an explicit approval flag (e.g., `approved: boolean`). Entries not marked approved are excluded from the production build.
5. Placeholder content may be used in local development only if it is fictional or sanitized and clearly identified as a placeholder (e.g., text prefixed with `[PLACEHOLDER]`).
6. Confidential employer information is never stored in the public repository, in content files, comments, commit history, or anywhere else, even if it is not displayed (see NFR-012, CR-03).

### NFR-010 — Optimized production assets
**Acceptance criteria**
1. Lighthouse Performance score ≥ 90 on mobile emulation.
2. Largest Contentful Paint ≤ 2.5 s and Cumulative Layout Shift ≤ 0.1 in Lighthouse mobile emulation.
3. Total JavaScript shipped on initial load is ≤ 150 KB gzip.
4. Raster images are served in a modern format (WebP or AVIF) and sized for their display dimensions; images below the fold use `loading="lazy"`.
5. Hashed assets under `/assets/` are served with long-lived cache headers.

### NFR-011 — SEO metadata and canonical URL
**Acceptance criteria**
1. `index.html` contains a descriptive `<title>` and `<meta name="description">`.
2. A canonical link points to `https://christopher-henning.com/`.
3. Open Graph and Twitter card tags (`og:title`, `og:description`, `og:image`, `og:url`, `twitter:card`) are present, with an approved preview image.
4. `robots.txt` and `sitemap.xml` are published at the site root.
5. A custom favicon replaces the Vite default.
6. Lighthouse SEO score ≥ 95.

**⚠ Pending owner approval:** page title, meta description, Open Graph preview image, favicon design.

### NFR-012 — Secure handling of public content
**Acceptance criteria**
1. The repository and build output contain no passwords, API keys, tokens, or credentials (verified by review before each commit).
2. No confidential employer information, internal hostnames, IP addresses, network diagrams, production screenshots, or proprietary source code is published **or stored in the repository**, whether or not it is displayed.
3. All external links using `target="_blank"` include `rel="noopener noreferrer"`.
4. Security response headers (at minimum `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`) are served through a static `_headers` file. The header policy is approved by the owner before release.
5. Personal contact information and résumé documents are published only after owner approval.

### NFR-013 — No unnecessary third-party dependencies
**Acceptance criteria**
1. Runtime dependencies are limited to `react` and `react-dom` unless the owner approves an addition.
2. Every new dependency is proposed with a written justification and approved before installation.
3. No third-party scripts, fonts, or trackers are loaded from external origins unless approved.

### NFR-014 — No additional hosting costs
**Acceptance criteria**
1. The site is served as static assets on the existing Cloudflare Workers configuration, using no paid features.
2. No server-side Worker code, KV, D1, R2, or other billable services are added.
3. No paid third-party services are required to build, test, or deploy.

### NFR-015 — Automated testing and continuous integration
**Acceptance criteria**
1. Vitest and React Testing Library are configured (subject to dependency approval, NFR-013), and `npm test` runs the suite.
2. Tests cover at minimum: navigation links resolve to existing sections, mobile menu open, close, and Escape behavior, and rendering of content-driven sections.
3. A GitHub Actions workflow runs lint, type check, tests, and build on every pull request to `main`.
4. A pull request is not merged while any CI step fails.
5. CI uses only free GitHub Actions minutes for public repositories (NFR-014).

---

## 4. Professional content requirements

### 4.1 Emphasis areas
Content shall emphasize the following areas, as supported by verified experience:
- Software engineering
- Enterprise systems administration
- Backend application development
- API integration
- Infrastructure automation
- Information security
- Industrial control and SCADA experience

### 4.2 Content rules
| ID | Rule |
|---|---|
| CR-01 | Do not invent professional experience, dates, accomplishments, project functionality, certifications, or performance metrics. |
| CR-02 | Treat all professional content as provisional until the owner approves it. Unapproved content must not appear in the production website or production build output. |
| CR-03 | Do not publish proprietary employer source code or confidential operational information, and never store confidential employer information in the public repository, even if it is not displayed. |
| CR-04 | Use sanitized or fictional data in all screenshots, diagrams, and demonstrations, and label it as such where appropriate. |
| CR-05 | AdminPortal is the featured application, subject to owner review and approval of its public case study. |
| CR-06 | Industrial control and SCADA experience is described only at a level that reveals no site-specific, vendor-configuration, or operational security details. |
| CR-07 | Placeholder content may be used for local development only if it is fictional or sanitized and clearly identified as a placeholder. Placeholders must never resemble real employer data. |

### 4.3 Pending content and assets register
Until an item is approved, it must not appear in the production website or production build output (NFR-009). Clearly identified fictional or sanitized placeholders may be used for local development only (CR-07). Approved items are listed exactly in §4.4.

| Item | Needed for | Status |
|---|---|---|
| Display name and professional title | FR-002, FR-012, NFR-011 | ✅ Approved 2026-12-26 |
| Hero introduction text | FR-002 | ✅ Approved 2026-12-26 |
| Profile photo (optional) | FR-002 | ✅ Approved 2026-12-26 |
| About text | FR-003 | ✅ Approved 2026-12-26 |
| AdminPortal case study and images | FR-005 | ⚠ Pending (only the name, as used in the About text, is approved) |
| Additional project list and details | FR-006 | ⚠ Pending |
| Experience entries | FR-007 | ✅ Approved (roles, generic organization descriptions, years, highlights; no employer names) |
| Skills and categories | FR-008 | ⚠ Pending |
| Education, accomplishments, certifications | FR-009 | ◐ Degree, concentration, expected graduation and GPA approved 2026-12-26; accomplishments and certifications ⚠ Pending |
| Résumé (PDF) | FR-010 | ⚠ Pending |
| Approved contact links | FR-011 | ◐ LinkedIn and GitHub approved 2026-12-26; others ⚠ Pending |
| Copyright notice | FR-012 | ✅ Approved 2026-12-26 |
| Page title, meta description | NFR-011 | ⚠ Pending |
| Open Graph preview image | NFR-011 | ⚠ Pending |
| Favicon | NFR-011 | ⚠ Pending |
| Security header policy | NFR-012 | ⚠ Pending |

### 4.4 Publication approvals
Approved by the owner on **2026-12-26** after visual review of the homepage. Only the items listed here are approved; everything else in §4.3 remains pending.

| Item | Approved content |
|---|---|
| Full name | Christopher Henning |
| Professional title | Software Developer & Enterprise Systems Professional |
| Professional introduction | "I build software that connects enterprise systems, automates complex workflows, and solves real-world operational challenges." |
| Profile photo | The owner-supplied headshot (`src/assets/christopher-henning.jpg`) |
| About section | The three About paragraphs in `src/content/about.ts`, including the AdminPortal name |
| Education | Kennesaw State University; Bachelor of Science in Information Technology, Enterprise Systems concentration; expected graduation Spring 2027; cumulative GPA 3.81 |
| Profile links | LinkedIn (`https://www.linkedin.com/in/chris-henning/`) and GitHub (`https://github.com/chenningksu`) |
| Copyright notice | "© {current year} Christopher Henning" |

**Professional experience** (approved by the owner after the 2026-12-26 approvals above; organizations shown only as approved generic descriptions, never employer names):

| Role | Organization (generic description) | Years | Approved highlights |
|---|---|---|---|
| Server Administrator | Local Government — Information Technology | 2021 – Present | Enterprise systems administration and infrastructure. Python and Flask application development. PowerShell and PowerCLI automation. Enterprise API integration and workflow automation. |
| Process Control Supervisor | Public Water Utility | 2021 | Technical leadership supporting industrial control systems. Coordination of system maintenance and operational reliability. |
| Process Control Analyst | Public Water Utility | 2017 – 2021 | Development and maintenance of SCADA applications. Industrial systems integration and communications. Support of mission-critical operational systems. |

Not approved: the résumé PDF and its other contents (including location, employer names, other experience details, projects, honors, coursework and certifications), technical skills, featured projects and the AdminPortal case study, certifications, and any other contact details.

---

## 5. Technical constraints

| ID | Constraint |
|---|---|
| TC-01 | Built with React, TypeScript, and Vite. |
| TC-02 | Styling uses plain CSS with CSS custom properties. |
| TC-03 | The initial release is a single-page application with anchor-based navigation. |
| TC-04 | No backend or database. |
| TC-05 | React Router and Tailwind CSS are not used without owner approval. |
| TC-06 | The existing Cloudflare Workers Static Assets configuration (`wrangler.jsonc`) is preserved; changes require approval. |
| TC-07 | Production deployment happens only through the existing GitHub → Cloudflare integration; no manual `wrangler deploy`. |
| TC-08 | Development happens on `feature/portfolio-homepage`; `main` is never modified directly. |
| TC-09 | Development environment: Windows, PowerShell, Visual Studio Code. |

---

## 6. Assumptions and dependencies
- Hosting, DNS, HTTPS, DNSSEC, the custom domain, and the GitHub integration are already configured and working.
- The owner will supply and approve all professional content and assets listed in §4.3.
- The GitHub repository is public; everything committed is treated as published.
- Vitest, React Testing Library, and any CI-related tooling require dependency approval before installation.

---

## 7. Out of scope for initial release
The following are excluded from v1.0 and may be considered for future releases:

| Feature | Notes |
|---|---|
| Blog and content management system | — |
| User accounts and authentication | — |
| Backend services and databases | Conflicts with TC-04 and NFR-014 for v1.0. |
| Contact form processing | Contact is provided through approved links only (FR-011). |
| Analytics and tracking | No third-party trackers (NFR-013). |
| Interactive project demonstrations | — |
| Detailed project-specific routes | Would require routing (TC-05). |

---

## 8. Release acceptance
Release v1.0 is accepted when:
1. All **Must** requirements meet their acceptance criteria.
2. Every **Should** requirement is met or deferred with recorded owner approval.
3. All items in §4.3 used on the published page are approved by the owner. Unapproved items are absent from the production build output.
4. `npm run lint`, the type check, and `npm run build` complete with zero errors.
5. The automated test suite (NFR-015) runs and passes, and the GitHub Actions CI workflow succeeds on the release pull request. **v1.0 is not released without successful automated tests and CI.**
6. The accessibility validation in NFR-003, both automated and manual, is complete.
7. The owner has reviewed the final page in a production-like preview before merging to `main`.

---

## 9. Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-11-29 | AI-assisted draft | Initial draft for owner review. |
| 0.2 | 2026-11-29 | AI-assisted draft | Owner revisions: NFR-015 raised to Must; production exclusion of unapproved content and a no-confidential-data-in-repo rule (NFR-009, NFR-012, CR-02, CR-03, new CR-07, §4.3); 44 × 44 px touch targets (FR-014); content-driven navigation collapse (FR-001, FR-014); first-screen expectation revised (§1.3); automated vs. manual accessibility validation clarified (NFR-003); tests and CI required for release (§8). |
| 1.0 | 2026-11-29 | Owner | Requirements approved as the implementation baseline. This approves the requirements only, **not** professional content: every item marked ⚠ Pending (§4.3) still requires separate owner approval. |
| 1.1 | 2026-12-26 | AI-assisted, owner-approved | Recorded the owner's publication approval of specific profile, About, education, link and copyright content (new §4.4; status updates in §1.4, §2, FR-002, FR-003, FR-009, FR-011, FR-012 and §4.3). All other content remains pending. No change to requirements. |
| 1.2 | 2026-12-26 | AI-assisted, owner-approved | Recorded the owner's publication approval of three professional experience entries with generic organization descriptions and without employer names, satisfying FR-007 AC2 (§2, FR-007, §4.3, §4.4). Skills, projects, certifications and the résumé remain pending. No change to requirements. |
