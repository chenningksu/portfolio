# Technical Architecture: Professional Portfolio Website

| Field | Value |
|---|---|
| Document status | **Approved — Implementation Baseline** |
| Version | 1.3 |
| Date | 2026-12-26 |
| Requirements baseline | [REQUIREMENTS.md](REQUIREMENTS.md) v1.0 |
| Governing instructions | [CLAUDE.md](../CLAUDE.md) |

This document describes *how* the requirements will be met. Where it conflicts with the requirements, the requirements win and this document is corrected.

---

## 1. Application architecture

| Aspect | Decision |
|---|---|
| Application type | Single-page React application (TC-03) |
| Language / build | TypeScript (strict) compiled and bundled by Vite (TC-01) |
| Rendering | Client-side rendering into `#root` from a static `index.html` |
| Navigation | Native HTML anchor links (`href="#projects"`) to section IDs; no router (TC-05) |
| State | Local React state only (`useState`), currently just the mobile menu's open/closed state |
| Data | Typed TypeScript modules compiled into the bundle; no runtime fetching |
| Backend / database | None (TC-04) |
| Hosting | Static files from `dist/`, served by the existing Cloudflare Workers Static Assets configuration (TC-06) |

**Runtime flow:** the browser loads `index.html` (static SEO metadata), then the hashed JS and CSS bundles from `/assets/`. React renders the layout and sections from typed content. All navigation after that is in-page scrolling handled by the browser.

**Not in scope:** server-side rendering or prerendering. Static metadata in `index.html` covers NFR-011; prerendering can be considered later if search visibility requires it (see §7).

---

## 2. Directory structure and component responsibilities

Directories are created only when their first file is added (CLAUDE.md).

```
src/
├── main.tsx                 Entry point: imports global styles, mounts <App/>
├── App.tsx                  Composes SkipLink, Header, <main> with sections, Footer
├── App.css                  Development-notice style
├── layout/
│   ├── SkipLink.tsx         "Skip to main content" link (FR-013)
│   ├── Header.tsx           Site name, primary <nav>, mobile menu toggle (FR-001, FR-014)
│   └── Footer.tsx           Copyright and approved links (FR-012)
├── sections/
│   ├── sectionConfig.ts     Ordered list of sections: id, nav label, component, visibility
│   ├── Hero.tsx             FR-002
│   ├── About.tsx            FR-003
│   ├── Projects.tsx         FR-004 – FR-006 (featured AdminPortal + project cards)
│   ├── Experience.tsx       FR-007
│   ├── Skills.tsx           FR-008
│   ├── Education.tsx        FR-009
│   └── Contact.tsx          FR-010, FR-011
├── components/
│   ├── Section.tsx          <section id> + <h2> wrapper; enforces heading structure (NFR-006)
│   ├── ButtonLink.tsx       Call-to-action link styled as a button
│   ├── ExternalLink.tsx     target="_blank" + rel="noopener noreferrer" + "opens in new tab" text (FR-006, NFR-012)
│   ├── ProjectCard.tsx      Reused for every project card
│   └── TagList.tsx          Technology / skill tags
├── content/
│   ├── site.ts, profile.ts, about.ts, experience.ts, education.ts, links.ts
│   │                        Approved content (approved: true); later: projects.ts, skills.ts
│   ├── production.ts        Composes approved content into the production PortfolioContent
│   ├── development.ts       Approved content plus placeholders; loaded only in development (§3.2)
│   ├── placeholders/        Fictional development-only content (CR-07)
│   └── index.ts             Single access point; selects production or development content (§3.2)
├── types/
│   └── content.ts           Interfaces for all content (NFR-007)
├── styles/
│   ├── tokens.css           Design tokens: color, spacing, type, radii, breakpoints (NFR-001)
│   └── base.css             Reset, typography, focus styles, reduced motion, layout helpers
├── assets/                  Images imported by components (hashed by Vite)
└── test/
    └── setup.ts             Vitest / Testing Library setup

public/                      Copied to dist/ unchanged
├── favicon.svg, og-image.png, robots.txt, sitemap.xml   (NFR-011)
└── _headers                 Security and cache headers (NFR-012, NFR-010)

scripts/
└── check-dist.mjs           Production build verification, native Node.js, run by `npm run build` (§3.2, §5)
```

**Responsibilities and rules**
- **Layout** components appear once per page and own landmarks (`<header>`, `<nav>`, `<footer>`).
- **Sections** read data from `content/index.ts`, render it through reusable components, and contain no hard-coded professional text (NFR-008).
- **Components** are presentational, typed through props, and have no knowledge of specific content.
- **`sectionConfig.ts`** is the single source for both the section order and the navigation links. A section with no approved content is not rendered *and* its nav link is not shown, so no link can point to a missing section (FR-013).
- **Styles:** each component has a co-located plain `.css` file with component-prefixed class names (e.g., `.project-card__title`). Components may use only token variables for color, spacing and type (NFR-001).
- **Tests** sit next to the code they test (`Header.test.tsx`); shared setup lives in `src/test/`.

---

## 3. Content management

### 3.1 Content model
All professional content is typed data in `src/content/` (NFR-009). Every entry extends a common base:

```ts
interface ContentEntry {
  readonly approved: boolean   // NFR-009 AC4
}
// Implemented in src/types/content.ts:
interface Profile extends ContentEntry { name; title; introduction; headshot?: ImageAsset }
interface AboutContent extends ContentEntry { paragraphs: readonly string[] }
interface ExperienceEntry extends ContentEntry { id; role; organization; startYear; endYear?; highlights: readonly string[] }
// organization: approved generic description, not an employer name; no endYear = "Present"
interface EducationEntry extends ContentEntry { institution; degree; details: readonly EducationDetail[] }
interface ProfileLink extends ContentEntry { id; label; href }   // label is the full accessible name

// Everything the page renders. A missing or empty part means "no approved
// content": the matching section and its nav link are omitted.
interface PortfolioContent {
  readonly site: SiteContent
  readonly profile?: Profile
  readonly about?: AboutContent
  readonly experience: readonly ExperienceEntry[]   // most recent first
  readonly education: readonly EducationEntry[]
  readonly links: readonly ProfileLink[]
}
// Project and SkillCategory follow the same pattern when their sections are built.
```

`sections/sectionConfig.ts` lists each section with an `isVisible(content)` check; `App.tsx` renders only visible sections and the header builds its links from the same list.

### 3.2 Keeping unapproved content out of production (NFR-009, CR-02, CR-07)
Filtering at runtime would hide unapproved entries but still ship them in the JavaScript bundle, which violates NFR-009 AC3. Exclusion therefore happens **at build time**, with three layers of protection:

| Layer | Mechanism |
|---|---|
| 1. Repository rule | Only two kinds of content are committed: **approved** real content (`approved: true`) in `src/content/*.ts`, and **fictional placeholders** (`approved: false`, text prefixed `[PLACEHOLDER]`) in `src/content/placeholders/`. Unapproved *real* drafts are never committed, because the repository is public. They may be used locally for review only, and must be loaded through `development.ts` like placeholders. |
| 2. Build-time selection | `content/index.ts` statically imports only `production.ts` (approved content). Development content (`development.ts`: approved content plus placeholders) is loaded with a **dynamic import inside an `import.meta.env.DEV` branch**, using top-level `await`. Vite replaces the flag with `false` in production builds and removes the dead branch before resolving imports, so `development.ts` and everything it imports are never part of the production module graph. |
| 3. Verification | Exclusion is verified against a **real production build** (see below) by `scripts/check-dist.mjs`, which runs automatically at the end of every `npm run build`. Unit tests also assert that every entry in the production content files has `approved: true`, and that production mode renders approved content without placeholders. |

**Why a dynamic import (not a static import plus tree-shaking):** a static import of development-only content is resolved even when the code that uses it is removed. Its text is tree-shaken out, but any **asset** it imports (for example an image) is still emitted to `dist/`. This was observed during implementation: an image imported only by development content appeared in the production build while `check-dist.mjs` passed. Loading all development-only content through the dynamic import in `content/index.ts` prevents this. Approved images are imported statically by approved content files, so they are emitted as intended.

**Verification requirement:** layers 1 and 2 are design measures, not proof. Static imports, tree-shaking behavior and the `[PLACEHOLDER]` marker scan must **not** be treated as evidence on their own that unapproved content has been removed. Exclusion is accepted only after these checks on actual production build output:
1. Run a real production build (`npm run build`) locally and in CI.
2. `scripts/check-dist.mjs` (native Node.js, no dependencies) scans every text file in `dist/`. It reads every string value from the placeholder source files in `src/content/placeholders/` (without executing them) and fails the build if any of those values, in raw or JavaScript-escaped form, or the `[PLACEHOLDER]` marker appears. It also verifies that `index.html` and every asset it references exist. Matched values are never printed.
3. Serve the build with `npm run preview` and confirm in the browser that sections without approved content, and their nav links, are absent.

Because it is part of `npm run build`, the script runs locally, in CI and in Cloudflare's production build, so a failed check blocks deployment. Its known limits are computed strings, template literals containing `${…}` and placeholder values shorter than 8 characters. It also checks only text: it reads values from `src/content/placeholders/` only and does not detect binary assets such as images. Review the `dist/` file list after content changes. These limits are one reason the manual check (3) and content review remain required.

```mermaid
flowchart LR
  A["content/*.ts<br/>approved: true"] --> I["content/index.ts"]
  P["content/placeholders/*.ts<br/>approved: false"] -->|"only if import.meta.env.DEV"| I
  I --> S["Sections"]
  S --> B["vite build → dist/"]
  B --> C{"check-dist.mjs<br/>placeholder marker or value found?"}
  C -->|yes| F["Build fails"]
  C -->|no| OK["Deployable"]
```

In development, the page displays placeholder content so the layout can be built before real content is approved. In production, a section with no approved entries is omitted entirely (§2).

### 3.3 Confidential information (NFR-012, CR-03, CR-06)
- Confidential employer information is never written to any file in the repository: content, comments, tests, fixtures or commit messages.
- Screenshots and diagrams (e.g., for AdminPortal) are created from sanitized or fictional data and approved before they are committed.
- `check-dist.mjs` also fails the build on private IPv4 addresses (RFC 1918: 10/8, 172.16/12, 192.168/16) and common credential formats (private-key blocks, AWS access keys, GitHub and Slack tokens) in `dist/`, as a safety net. It does not replace review before each commit.
- The résumé PDF (FR-010) and contact links (FR-011) are added only after owner approval; until then no link is rendered. The LinkedIn and GitHub links are approved (REQUIREMENTS §4.4); the résumé is not.

---

## 4. Design system

### 4.1 Tokens (`styles/tokens.css`)
| Group | Tokens (examples) | Notes |
|---|---|---|
| Color | `--color-bg`, `--color-surface`, `--color-border`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-accent-hover`, `--color-focus` | Dark backgrounds with blue as the accent (NFR-001). Every text/background pair is checked against NFR-003 contrast ratios before use. Final values are recorded in the token file. |
| Typography | `--font-sans`, `--font-mono`, `--text-sm` … `--text-3xl` | System font stack: no external font requests (NFR-013, CSP-friendly). Sizes in `rem` with `clamp()` for fluid headings. |
| Spacing | `--space-1` … `--space-8` | `rem`-based scale |
| Layout | `--content-max-width`, `--header-height` | `--header-height` drives `scroll-margin-top` on sections (FR-013 AC3) |
| Shape / motion | `--radius-*`, `--transition-fast` | Transitions disabled under reduced motion |

### 4.2 Responsive layout (NFR-002)
- Mobile-first CSS; layouts use Flexbox and Grid with `minmax()` so cards reflow without fixed breakpoints where possible.
- Media queries use `em` units so they respond to the user's browser font size and zoom level.
- **Navigation collapse (FR-001, FR-014):** the collapse breakpoint is set from the measured width of the full navigation plus comfortable spacing, not from a device category. It is defined once and verified at the NFR-002 test widths and at 200% zoom.

### 4.3 Accessibility built into the design (NFR-003 – NFR-006)
- **Typography:** body text ≥ 1rem, line height ~1.5, line length ≤ ~70ch, real heading hierarchy (one `<h1>` in the hero, `<h2>` per section).
- **Focus:** a global `:focus-visible` style with ≥ 3:1 contrast. `outline` is never removed without a replacement.
- **Motion:** `scroll-behavior: smooth` and transitions apply only inside `@media (prefers-reduced-motion: no-preference)`.
- **Mobile menu:** follows the WAI-ARIA *disclosure* pattern: a `<button>` with `aria-expanded` and `aria-controls`; Escape closes it and returns focus to the button; choosing a link closes it. It is not a modal, so there is no focus trap (NFR-004 AC5). The menu also closes if the viewport widens past the collapse breakpoint.
- **Targets:** menu controls 44 × 44 CSS px where practical and never below 24 × 24 (FR-014).
- **Landmarks:** a skip link leads to `<main id="main" tabindex="-1">`.

---

## 5. Testing strategy

| Layer | Tool | Runs | Covers |
|---|---|---|---|
| Type checking | `tsc -b` (strict) | Locally, in CI | NFR-007 |
| Linting | ESLint (existing config; type-aware and a11y rules proposed later) | Locally, in CI | NFR-008 |
| Unit / component tests | Vitest + React Testing Library + jsdom | Locally, in CI | NFR-015 AC2 (see below) |
| Production build verification | `scripts/check-dist.mjs` (native Node.js, no dependencies): build structure, placeholder marker and values, private IPv4 and credential patterns (§3.2, §3.3). Also runnable alone with `npm run check:dist`. | At the end of every `npm run build`: locally, in CI and in Cloudflare's build | NFR-009, NFR-012 |
| Responsive testing | Browser DevTools at 320, 375, 768, 1024, 1280, 1920 px and 200% zoom | Manually, before release | NFR-002 |
| Automated accessibility | Lighthouse and axe DevTools on the production preview (`npm run preview`) | Manually, before release | NFR-003 AC1–2 |
| Manual accessibility | Keyboard-only walkthrough, NVDA or Narrator, contrast checks, WCAG 2.2 AA review | Manually, before release | NFR-003 AC3–6, NFR-004, NFR-005 |
| Performance / SEO | Lighthouse (mobile) | Manually, before release | NFR-010, NFR-011 |

**Minimum component tests (NFR-015 AC2):**
- Every nav link's `href` matches a rendered section `id`.
- Sections with no approved content render nothing and have no nav link.
- Mobile menu: the toggle updates `aria-expanded`; Escape closes the menu and focuses the toggle; choosing a link closes the menu.
- Content-driven sections render the entries they are given.
- Every production content entry has `approved: true`.
- Content selection returns placeholder content only in development mode.

Build-output checks (no placeholder value anywhere in `dist/`) are handled by `scripts/check-dist.mjs`, not by component tests (§3.2).

**Approved dev dependencies** (owner approval recorded in §9; installed in plan step 3, not before): `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`.

Automated results support, but do not establish, WCAG 2.2 AA conformance (NFR-003 note).

---

## 6. CI/CD workflow

```mermaid
flowchart LR
  D["Local work on<br/>feature/portfolio-homepage"] -->|"push (approved)"| G["GitHub"]
  G --> CI["GitHub Actions CI<br/>audit · lint · typecheck · test · build + check-dist"]
  G -->|"pull request to main (approved)"| PR["Review + CI must pass"]
  PR -->|"merge (approved)"| M["main"]
  M --> CF["Existing Cloudflare GitHub integration<br/>builds and deploys to production"]
```

1. **Feature branches:** all work happens on `feature/portfolio-homepage` (TC-08), in small commits. Commits, pushes, PRs and merges each need explicit approval (CLAUDE.md).
2. **CI (`.github/workflows/ci.yml`):** runs on pushes to `feature/**` and on pull requests to `main`.
   - Steps: checkout, set up Node from `.node-version` with npm cache, then `npm ci`, `npm audit`, `npm audit signatures`, `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` (which runs `scripts/check-dist.mjs`).
   - Actions are pinned to full commit SHAs; the runner is `ubuntu-24.04`.
   - Runs with read-only `contents` permission and no secrets.
   - Uses free Actions minutes for public repositories (NFR-015 AC5, NFR-014).
3. **Pull requests:** the release PR to `main` must have passing CI before merge (NFR-015 AC4, REQUIREMENTS §8). Branch protection on `main` requiring CI is approved in principle, subject to the repository's GitHub plan supporting it. It is configured only after CI is set up and working (§9).
4. **Deployment:** unchanged. The existing Cloudflare GitHub integration builds `main` and deploys it. CI never deploys, and no Wrangler or Cloudflare configuration changes (TC-06, TC-07).
5. **Preview deployments:** verified before the first push (§9). The Cloudflare integration builds non-production branches with `npm run build` and runs `npx wrangler preview`, which requires the empty `"previews": {}` block in `wrangler.jsonc` (owner-approved). Production still deploys only from `main`.

---

## 7. Architecture decisions and trade-offs

| Decision | Rationale | Trade-off accepted |
|---|---|---|
| **Plain CSS with custom properties instead of Tailwind** (TC-02, TC-05) | No extra dependency or build step; tokens give one place to define the theme; markup stays semantic and readable; demonstrates CSS fundamentals. | More hand-written CSS and naming discipline. Co-located files with prefixed class names limit style collisions. CSS Modules (built into Vite) remain an option if collisions become a problem. |
| **Native anchor navigation instead of React Router** (TC-03, TC-05) | One page needs no routing; the browser handles scrolling, the URL hash, back/forward and shareable links; no JavaScript is needed to navigate; fewer accessibility pitfalls. | No separate per-project pages. Detailed project routes are out of scope for v1.0 (REQUIREMENTS §7); a router can be added later with approval. |
| **Local React state instead of a state framework** | The only interactive state is the mobile menu; `useState` in `Header` is enough. Content is static and imported directly. | If shared state grows, the first step would be React Context, not a library. |
| **Static hosting with no extra infrastructure** (TC-04, NFR-014) | Zero added cost; no servers to secure or maintain; fast cached delivery; uses the existing deployment as is. | No server-side features (contact form, analytics), which are out of scope. Client-side rendering means content depends on JavaScript; static metadata in `index.html` mitigates SEO impact, and prerendering can be revisited later. |
| **Build-time content exclusion** (NFR-009) | Unapproved content is kept out of `dist/` by design, and its absence is proven by testing the actual production build output, not assumed (§3.2). | Placeholders live in separate files, `content/index.ts` has a small DEV-only branch, and CI runs an extra build-output test. |
| **Keep `not_found_handling: "single-page-application"`** (TC-06) | Preserves the approved deployment configuration. | Unknown paths return the home page with HTTP 200 ("soft 404"). Changing to `"404-page"` would need approval. |

---

## 8. Implementation plan

Each step is one small, reviewable commit on `feature/portfolio-homepage`. Steps that need extra approval are marked **(approval)**. Every step ends with `npm run lint` and `npm run build`, plus tests from step 3 onward.

| # | Step | Requirements |
|---|---|---|
| 1 | **Project hygiene:** add `.wrangler/` to `.gitignore`; add `.gitattributes` for consistent line endings across Windows and Linux (text files normalized to LF, binary files such as images and PDFs marked `binary`), then confirm `git status` shows no unexpected changes; set `"strict": true` explicitly in `tsconfig.app.json`. Standardize on Node 24 (`engines`, `@types/node` aligned to 24) **only after verifying that the Cloudflare build environment supports it** (§9). | NFR-007 |
| 2 | **Remove starter boilerplate:** delete the demo assets, counter and template CSS; add a minimal semantic `App` shell (`<main>`); replace the template README. | NFR-006, NFR-008 |
| 3 | **Test tooling:** install the five approved test dependencies (§5); add `test` script, `src/test/setup.ts` and a first smoke test. | NFR-015 |
| 4 | **CI and build checks:** add `scripts/check-dist.mjs` (production build verification, §3.2), run it from `npm run build`, and add `.github/workflows/ci.yml`. Once CI is confirmed working, propose branch protection for `main` **(GitHub settings change: approval)**. | NFR-015, NFR-009, NFR-012 |
| 5 | **Design tokens and base styles:** `tokens.css` and `base.css` (dark theme, focus styles, reduced motion); verify contrast. | NFR-001, NFR-003 – NFR-005 |
| 6 | **Content model:** `types/content.ts`, `content/index.ts` with DEV-only placeholders, fictional placeholder data, approval-flag tests. Prove exclusion with a real production build and `check-dist.mjs` (§3.2). | NFR-007, NFR-009, CR-07 |
| 7 | **Layout:** `SkipLink`, `Header` with responsive nav and mobile disclosure menu, `Footer`, `Section`, `sectionConfig.ts`, with tests. | FR-001, FR-012 – FR-014, NFR-004 |
| 8 | **Hero and About.** | FR-002, FR-003 |
| 9 | **Projects:** featured AdminPortal layout, `ProjectCard`, `ExternalLink`, `TagList`. | FR-004 – FR-006 |
| 10 | **Experience, Skills, Education.** | FR-007 – FR-009 |
| 11 | **Contact and résumé slot:** résumé link renders only when an approved résumé is configured. | FR-010, FR-011 |
| 12 | **SEO and public files:** title, description, canonical, Open Graph tags, favicon, `robots.txt`, `sitemap.xml` (content values pending approval). | NFR-011 |
| 13 | **Security and cache headers:** `public/_headers` with CSP and the other baseline headers, plus long-lived cache for `/assets/*` **(approval of header policy)**. Verify the CSP against the production preview. | NFR-012, NFR-010 |
| 14 | **Validation pass:** responsive, keyboard, screen reader, Lighthouse and axe checks; fix any findings. | NFR-002, NFR-003, NFR-010 |
| 15 | **Content approval:** replace placeholders with owner-approved content, section by section **(owner approval of each item in REQUIREMENTS §4.3)**. | §4, NFR-009 |
| 16 | **Release:** open PR to `main`, confirm CI passes and the owner reviews a production-like preview, then merge **(approval)**. Cloudflare deploys automatically. | REQUIREMENTS §8 |

**Before the first push** of the feature branch (whenever it happens, e.g., to run CI in step 4): verify Cloudflare preview deployment behavior (§9, decision 2).

---

## 9. Owner decisions

Recorded 2026-12-26.

| # | Topic | Decision | Status |
|---|---|---|---|
| 1 | Test dependencies | `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom` and `@testing-library/user-event` are **approved** for the testing phase. They are installed in plan step 3, not before. | Approved; install deferred to step 3 |
| 2 | Cloudflare preview deployments | Verified by the owner in the Cloudflare dashboard before the first push: preview branch builds are enabled (`npm run build`, then `npx wrangler preview`). The `previews` block was added to `wrangler.jsonc` with owner approval, and preview builds now succeed. | Verified |
| 3 | Branch protection on `main` | **Approved in principle**, subject to the repository's GitHub plan supporting it. GitHub settings changes are deferred until CI is configured and working. | Deferred until after step 4 |
| 4 | Node version | Standardizing on **Node 24** and aligning `@types/node` with it is **approved** as part of project maintenance. Cloudflare build compatibility must be verified before runtime requirements change. | Approved; pending Cloudflare compatibility check |

---

## 10. Revision history
| Version | Date | Author | Change |
|---|---|---|---|
| 0.1 | 2026-12-26 | AI-assisted draft | Initial architecture draft for owner review. |
| 1.0 | 2026-12-26 | Owner | Architecture and implementation plan approved as the implementation baseline. Owner decisions recorded (§9). Added: production content exclusion must be proven by testing real production build output (§3.2, §5, §6, §7, plan steps 4 and 6); `.gitattributes` added to project hygiene (step 1); Cloudflare preview verification required before the first push (§6, §8). |
| 1.1 | 2026-12-26 | AI-assisted, owner-approved | Documentation correction: production build verification is implemented as the native Node.js script `scripts/check-dist.mjs`, run by `npm run build`, rather than a Vitest-based build-output test (§2, §3.2, §3.3, §5, §6, plan steps 4 and 6). CI steps updated to match the implemented workflow, including `npm audit` and `npm audit signatures`. No change to requirements or approved scope. |
| 1.2 | 2026-12-26 | AI-assisted, owner-approved | Documented the implemented content selection: `production.ts` (approved content) is imported statically and `development.ts` (approved content plus placeholders) through a DEV-only dynamic import, because static imports still emit assets into production builds (§2, §3.1, §3.2). Recorded the `check-dist.mjs` text-only limitation, the implemented content interfaces and section configuration, verified Cloudflare preview builds (§6, §9 decision 2), and approved profile links (§3.3). No change to requirements or approved scope. |
| 1.3 | 2026-12-26 | AI-assisted | Added `experience.ts` and the `ExperienceEntry` interface to the directory plan and content model (§2, §3.1). No change to requirements or approved scope. |
