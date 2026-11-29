# CLAUDE.md

Persistent instructions for AI-assisted work on this repository.

| Item | Value |
|---|---|
| Production URL | https://christopher-henning.com |
| Repository | `chenningksu/portfolio` (treat as **public**) |
| Development branch | `feature/portfolio-homepage` |
| Environment | Windows, PowerShell, Visual Studio Code |

## Project purpose
- Build a professional software engineering portfolio.
- Present the owner as an experienced enterprise IT professional and software developer.
- Demonstrate backend development, full-stack development, enterprise systems, API integration, and infrastructure automation.
- Use this project to practice professional AI-assisted software engineering.
- Maintain zero additional hosting costs.

## Technology stack
- React + TypeScript, built with Vite
- Plain CSS with CSS custom properties for design tokens
- ESLint
- Vitest + React Testing Library (future automated tests)
- Git + GitHub; GitHub Actions (future CI)
- Cloudflare Workers Static Assets

## Commands
| Task | Command |
|---|---|
| Dev server | `npm run dev` |
| Lint | `npm run lint` |
| Type-check + production build | `npm run build` |
| Preview build locally | `npm run preview` |

## Application architecture
- Start as a single-page responsive portfolio.
- Build with reusable React components.
- Keep professional content separate from presentation (typed content files, not hard-coded markup).
- Use these `src/` directories as needed: `components/`, `layout/`, `sections/`, `content/`, `types/`, `styles/`, `assets/`, `test/`.
- Do not create empty directories.
- **Requires approval:** React Router, Tailwind CSS, any backend, any database.

## Coding standards
- Use strongly typed TypeScript; avoid `any`.
- Use functional React components and appropriate hooks.
- Favor simple, readable, maintainable code.
- Avoid unnecessary abstractions and dependencies.
- Explain significant architectural decisions.
- Follow existing project conventions where appropriate.

## Design requirements
- Professional, modern appearance.
- Initial direction: dark theme with blue accents.
- Responsive layouts for desktop, tablet, and mobile.
- Semantic HTML and accessible navigation.
- Target WCAG 2.2 AA.
- Support keyboard navigation, visible focus indicators, and `prefers-reduced-motion`.
- Optimize for performance and SEO.

## Security and privacy
- Never include passwords, API keys, tokens, or credentials.
- Never expose confidential employer information, internal hostnames, IP addresses, network diagrams, production screenshots, or proprietary source code.
- Use sanitized or fictional data for demonstrations.
- Never fabricate professional accomplishments, project features, certifications, or metrics.
- Get approval before publishing personal contact information or résumé documents.

## Git workflow
- Check `git status` before starting any task.
- Work on feature branches; never modify `main` directly.
- Keep changes small and logically organized.
- Use descriptive commit messages.
- Review diffs before committing.
- **Requires explicit approval:** commit, push, merge, or create a pull request.
- Never force-push or use destructive Git commands.

## Testing and validation
- Run `npm run lint` and `npm run build` after relevant changes.
- Add automated tests once Vitest is configured.
- Test responsive layouts, accessibility, navigation, and user-facing functionality.
- Report actual results. Never claim a test passed unless it was run successfully.

## Deployment restrictions
- Hosting, DNS, HTTPS, DNSSEC, the custom domain, and GitHub integration are already configured.
- Production deploys happen **only** through the GitHub → Cloudflare integration.
- Do not run `wrangler deploy` or deploy manually.
- Do not modify DNS, domain routing, or Cloudflare settings.
- Preserve the existing Cloudflare and Wrangler configuration; get approval before changing `wrangler.jsonc` or any deployment configuration.

## AI agent workflow
1. Inspect existing code before modifying it.
2. Clarify requirements when necessary.
3. Explain the proposed approach before significant changes.
4. Implement only the approved task.
5. Get approval before installing dependencies.
6. Summarize modified files, decisions, test results, and remaining issues.
7. Stop after completing the approved task.
