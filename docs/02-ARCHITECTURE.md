# 02 - Architecture

## Principles
- Start simple, split later. One API serves web and mobile.
- Content is data: everything the website shows must be available via the API.
- Human in the loop for editorial and AI content.
- Cheap to run in the early phases; scalable later.

## High-level diagram
```
 Readers (web, Android, iOS)
        |
   CDN / Cloudflare  ---- images, GLB 3D files (object storage)
        |
  Next.js web app (SSR/ISR, ar/en)  <-- reads --+
        |                                        |
   REST API v1 (OpenAPI) ------------------ CMS / Admin (editors)
        |
   PostgreSQL  +  Search (Meilisearch, Phase 1b)
        |
   Worker (Node + BullMQ + Redis)  -> ingestion -> AI drafts -> editor review queue
```

## Recommended stack (confirm via ADR before Phase 1)
| Area | Choice | Why |
|---|---|---|
| Monorepo | pnpm workspaces + Turborepo | one repo for web, shared types, worker |
| Web | Next.js (App Router) + TypeScript + Tailwind | SSR/ISR for SEO, huge ecosystem |
| i18n | next-intl | ar (RTL) + en |
| CMS/Admin | Payload CMS (self-hosted, TypeScript, Postgres) | editorial roles/workflow without building an admin from scratch; alternative: Strapi |
| Database | PostgreSQL | relational specs data fits well |
| ORM | Payload's DB layer for CMS data; Drizzle or Prisma for custom tables | pick one, record ADR |
| Search | Meilisearch (later) | fast, Arabic-friendly typo tolerance |
| Jobs | BullMQ + Redis | ingestion, AI drafts, scheduling |
| Media | Cloudflare R2 or S3 + image optimization | cheap egress, CDN |
| 3D | three.js via @react-three/fiber + drei, GLB assets | see 06 |
| Hosting | Web: Vercel or a VPS; DB: managed Postgres; CDN: Cloudflare | decide in ADR |
| CI/CD | GitHub Actions | lint, typecheck, test, build on every PR |
| Mobile | Android: Kotlin + Jetpack Compose. iOS: Swift + SwiftUI | native, consume the same REST API |

Always verify current stable versions at install time; do not pin from memory.

## Repo layout
```
/apps/web        Next.js site (+ CMS if Payload is embedded)
/apps/worker     ingestion + AI drafting jobs
/packages/shared types, zod schemas, API client
/packages/ui     shared UI components (optional)
/android         native Android app (Phase 5)
/ios             native iOS app (Phase 5; needs macOS + Xcode)
/docs            these documents + decisions/
/infra           docker-compose, deployment config
```

## API
- REST, versioned: `/api/v1/...`. OpenAPI spec generated and committed.
- Public read endpoints: articles, categories, tags, authors, devices, variants, search.
- Auth only for editors (CMS) in MVP; user accounts in Phase 6.
- Cache aggressively (CDN + ISR); invalidate on publish.

## Editorial + AI pipeline (Phase 2)
1. `ingestion_sources` lists official feeds (company newsrooms, press release RSS).
2. Worker fetches (respect robots.txt and rate limits), stores `ingestion_items`, deduplicates.
3. AI creates a DRAFT only: short summary, key facts list, source link. Marked `ai_assisted = true`.
4. Editor reviews/edits/rejects in the CMS queue. Only editors publish.
5. Kill switch and daily cost cap for AI calls.

## Mobile
- Android native first (can be built and tested on Windows). iOS native requires a Mac with Xcode (or a cloud Mac CI) and an Apple Developer account.
- Apps are thin clients: feed, article, categories, search, device page, push notifications, dark mode, RTL.

## Environments
- local (docker-compose), staging (auto-deploy from `main`), production (manual promote).
- Secrets only in the hosting provider's secret store and local `.env.local`.

## Security and privacy
- Least-privilege roles (admin, editor, author). Rate limiting on public API. CSP headers.
- Backups: daily DB backups, tested restore.
- If user accounts are added, review Saudi PDPL and GDPR obligations first.

## Observability
- Error tracking (Sentry or similar), uptime check, structured logs, basic analytics (privacy-friendly).

## Decisions pending (create ADRs)
CMS (Payload vs Strapi), ORM, hosting, search timing, iOS build approach (Mac vs cloud CI).
