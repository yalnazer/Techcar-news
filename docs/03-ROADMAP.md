# 03 - Roadmap (each task = one branch = one PR)

Do tasks in order. Do not start a phase before the previous phase's acceptance criteria pass.

## Phase 0 - Foundation
- T0.1 Init pnpm + Turborepo monorepo, TypeScript, ESLint, Prettier, commit hooks. AC: `pnpm install && pnpm lint && pnpm build` pass.
- T0.2 GitHub Actions CI: lint, typecheck, test, build on PR.
- T0.3 Place `AGENTS.md` at root and docs in `/docs`; README with setup steps.
- T0.4 docker-compose for local Postgres (Redis later); `.env.example`.

## Phase 1 - Web MVP (tech news only)
- T1.1 Next.js app: layout, header/footer, dark mode, i18n (ar default RTL, en).
- T1.2 CMS collections: Articles, Categories, Tags, Authors, Media. Roles: admin, editor, author. Workflow: draft, in_review, published, scheduled.
- T1.3 Public pages: home, category, tag, article, author, basic search, 404.
- T1.4 SEO: metadata, OpenGraph, sitemap, news sitemap, RSS, JSON-LD NewsArticle, canonical/hreflang.
- T1.5 Images: upload, responsive sizes, AVIF/WebP, required alt text.
- T1.6 Seed script with 20+ fake articles (clearly fake, dev only).
- T1.7 Performance and accessibility pass (Lighthouse mobile >= 90).
- T1.8 Staging deploy.
AC: an editor publishes an article end to end; pages are fast, RTL-correct, indexable.

## Phase 2 - Editorial automation
- T2.1 Sources registry + fetch jobs (BullMQ/Redis), robots.txt respected.
- T2.2 Deduplication of the same story.
- T2.3 AI draft generation (draft only, `ai_assisted=true`, never auto-publish).
- T2.4 Editor review queue: approve, edit, reject, fact checklist.
- T2.5 Admin dashboard: queue, errors, AI cost per day, kill switch.
AC: nothing reaches the public site without human approval.

## Phase 3 - Devices and 3D viewer
- T3.1 Device data model (see 04) + admin forms + CSV import.
- T3.2 Device page: specs, colors, related news. Compare up to 3 devices.
- T3.3 3D viewer MVP (see 06): parametric phone, color switching, rotate/zoom.
- T3.4 Exploded internals view with labeled real specs.
- T3.5 Link articles to devices.
AC: user opens a device, switches colors, sees internals; fallback works without WebGL.

## Phase 4 - Cars
- T4.1 Cars categories + article templates. T4.2 Car data model + pages. T4.3 Compare. T4.4 Car sources for ingestion.

## Phase 5 - Native apps
- T5.1 Stable public API v1 + OpenAPI.
- T5.2 Android (Kotlin, Compose): feed, article, categories, search, device page, dark mode, RTL.
- T5.3 Push notifications (FCM; APNs for iOS).
- T5.4 iOS (Swift, SwiftUI) - needs macOS/Xcode.
- T5.5 Store releases.

## Phase 6 - Accounts and growth
- Accounts, bookmarks, follow brands/devices, newsletter, comment moderation, analytics, ads/affiliate disclosure.
