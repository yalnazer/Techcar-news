# AGENTS.md - rules for AI coding agents (Grok Build)

Owner: Yousef Al-Nazer (GitHub: yalnazer). Environment: Windows laptop, PowerShell.
The owner is a beginner: explain every non-trivial command in plain words before running it.
Read `docs/` before starting any task. Working name of the project: `techcar-news` (rename later).

## Workflow (strict)
1. Never commit to `main`. One task = one branch = one PR. Branch names: `feat/<slug>`, `fix/<slug>`, `docs/<slug>`, `chore/<slug>`.
2. Open the PR but NEVER merge it. The owner merges on GitHub.
3. Before any commit run: lint, typecheck, tests, build. Show the results.
4. Show the diff and wait for the owner's explicit approval before commit and push.
5. Commit messages follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
6. Git identity is set LOCALLY in this repo only. Never change global git config.
7. Never use `--force`, `reset --hard`, `clean -fd`, or delete branches/files outside the current task without asking.
8. Never commit secrets. Use `.env.local` (gitignored). Keep `.env.example` updated with variable NAMES only.
9. Ask before: installing global tools, running destructive commands, calling paid APIs, sending data to external services.
10. Tell the owner exactly which files you created or changed, and why.

## Code conventions
- TypeScript strict mode everywhere on the web side. Package manager: pnpm. Node: current LTS.
- ESLint + Prettier. No unused code, no `any` without a comment.
- Validate all env vars at startup (zod). Validate all API input.
- i18n from day one: no hardcoded UI strings; Arabic (RTL) is the default locale, English second. Use CSS logical properties (`margin-inline-start`, etc.).
- Accessibility: semantic HTML, alt text required for content images, keyboard navigable.
- Performance: article pages Lighthouse mobile >= 90. Lazy-load anything heavy (especially the 3D viewer).
- Tests: unit tests for logic, Playwright smoke tests for key pages.
- Record important technical decisions as short ADRs in `docs/decisions/NNN-title.md`.

## Definition of done (every PR)
- Builds, lints, tests pass. README or docs updated if behavior changed.
- PR description: what changed, how to test, screenshots for UI.
- No secrets, no large binaries (use object storage or Git LFS for 3D assets).

## Docs map
- `docs/01-PRODUCT-BRIEF.md` - what and why
- `docs/02-ARCHITECTURE.md` - how it is built
- `docs/03-ROADMAP.md` - phases and tasks (each task = one PR)
- `docs/04-DATA-MODEL.md` - database design
- `docs/05-CONTENT-AND-LEGAL.md` - sourcing, copyright, AI-content rules
- `docs/06-3D-VIEWER-SPEC.md` - the 3D phone viewer
- `docs/07-UI-UX-SPEC.md` - design system, screens, Arabic style guide
- `docs/08-FEATURES-WEB-AND-MOBILE.md` - feature matrix web/Android/iOS/admin
- `docs/09-BACKEND-API-SPEC.md` - API, jobs, search, notifications, security
- `docs/10-MOBILE-NATIVE-SPEC.md` - native Android and iOS apps
