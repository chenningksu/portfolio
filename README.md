# Portfolio

Source for the professional software engineering portfolio at **https://christopher-henning.com**.

The site presents enterprise software development, systems administration, API integration and infrastructure automation experience. It is also a practice project for professional, AI-assisted software engineering, and runs with zero additional hosting cost.

> **Status:** under development. Professional content is added only after owner approval.

## Technology stack
- React + TypeScript, built with Vite
- Plain CSS with CSS custom properties
- ESLint
- Vitest + React Testing Library
- GitHub Actions CI
- Cloudflare Workers Static Assets

## Local development
**Node.js 24 is required** (`>=24.15.0 <25`, set in `package.json` `engines`). `.node-version` pins the major version for tools that read it.

| Environment | Node.js | npm |
|---|---|---|
| Cloudflare Workers Builds (verified from build log) | 24.22.1 | 10.9.2 |
| Local development (reference workstation) | 24.22.3 | 11.x |

| Task | Command |
|---|---|
| Install dependencies | `npm ci` |
| Start the dev server | `npm run dev` |
| Lint | `npm run lint` |
| Type-check only | `npm run typecheck` |
| Run tests once | `npm test` |
| Run tests in watch mode | `npm run test:watch` |
| Type-check, build for production (`dist/`) and verify the output | `npm run build` |
| Verify an existing `dist/` only | `npm run check:dist` |
| Preview the production build | `npm run preview` |

Tests use Vitest, React Testing Library and jsdom. Test files sit next to the code they test (`*.test.ts` / `*.test.tsx`); shared setup is in `src/test/setup.ts`.

Development builds show clearly marked placeholder content. Production builds exclude it (see [ARCHITECTURE.md §3](docs/ARCHITECTURE.md)).

### Production build verification
`npm run build` finishes by running [`scripts/check-dist.mjs`](scripts/check-dist.mjs), so every production build is verified, including Cloudflare's. The build fails if `dist/`:
- is missing `index.html` or any asset it references;
- contains the `[PLACEHOLDER]` marker or any text value from `src/content/placeholders/`;
- contains a private IPv4 address (RFC 1918) or a common credential format (private key, AWS access key, GitHub or Slack token).

Matched values are never printed. These checks **supplement, but do not replace,** manual content and security review.

## Continuous integration
[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every push to a `feature/**` branch and on every pull request to `main`. On Ubuntu with the Node version from `.node-version`, it runs:

`npm ci` → `npm audit` → `npm audit signatures` → `npm run lint` → `npm run typecheck` → `npm test` → `npm run build` (including build verification)

Any failing step fails the workflow. CI has read-only repository access, uses no secrets and never deploys.

## Deployment
Deployment is automated by the existing GitHub → Cloudflare integration: changes merged to `main` are built and deployed to production. Manual deploys with Wrangler are not used.

| Cloudflare build setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` (uses the project's Wrangler version from `package-lock.json`) |

Work happens on feature branches and reaches `main` through pull requests.

## Project documentation
- [CLAUDE.md](CLAUDE.md): working rules for AI-assisted development
- [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md): approved requirements and acceptance criteria
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): approved architecture and implementation plan
