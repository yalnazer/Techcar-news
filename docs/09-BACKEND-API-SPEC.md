# 09 - Backend and API spec

## Modules
Content (articles, categories, tags, authors, media), Devices (brands, chipsets, devices, variants, models3d), Search, Ingestion + AI drafts (worker), Notifications, Analytics events, Auth (editors first, readers later), Admin tooling.

## API rules
- REST under `/api/v1`. OpenAPI 3 spec committed at `packages/shared/openapi.yaml`; clients generated from it.
- JSON, UTF-8. Query param `locale=ar|en` (default ar). Cursor pagination: `?limit=20&cursor=...`.
- Errors: RFC 9457 problem+json (`type`, `title`, `status`, `detail`, `instance`).
- Caching: `ETag` + `Cache-Control`; CDN caching for public GETs; on publish, call revalidate webhook for web and purge CDN.
- Rate limiting per IP; stricter on search and auth. CORS allow-list. Input validated with zod.
- Idempotency keys for any future POST that creates paid or user data.

## Public endpoints (read)
- `GET /articles` (filters: category, tag, device, brand, status=published, q)
- `GET /articles/{slug}` | `GET /home` (aggregated blocks for fast first paint)
- `GET /categories` | `GET /tags` | `GET /authors/{slug}`
- `GET /search?q=` (articles + devices + brands)
- `GET /brands` | `GET /brands/{slug}` | `GET /chipsets`
- `GET /devices` (filters: brand, year, type, chipset, ram, battery range) | `GET /devices/{slug}`
- `GET /devices/{slug}/variants` | `GET /devices/{slug}/model3d` | `GET /devices/compare?slugs=a,b,c`
- `GET /sitemap/*`, `GET /rss.xml`, `GET /health`

## Reader endpoints (Phase 6)
`POST /auth/*`, `GET/PATCH /me`, `GET/POST/DELETE /me/bookmarks`, `GET/POST/DELETE /me/follows`, `POST /me/push-tokens`, `POST /newsletter/subscribe`, `DELETE /me` (account deletion, required by app stores).

## Admin and worker (internal, authenticated)
CMS handles content CRUD. Custom: `GET/POST /admin/ingestion/sources`, `GET /admin/ingestion/items`, `POST /admin/ai-drafts/{id}/approve|reject`, `GET /admin/stats`.

## Jobs (BullMQ)
`fetch-source` (every N min), `dedupe`, `draft-article` (AI), `publish-scheduled`, `reindex-search`, `send-push`, `generate-sitemaps`, `image-optimize`, `backup-check`.

## Search
Start with Postgres full-text (Arabic and English configs). Move to Meilisearch when content passes a few thousand articles or when typo tolerance is needed. Index: articles, devices, brands.

## Notifications
FCM for Android, APNs for iOS. Topic model: `breaking`, `cat:{slug}`, `brand:{slug}`, `device:{slug}`. Quiet hours, daily cap, user control. Web push optional later.

## Analytics
Privacy-friendly web analytics + app events (`screen_view`, `article_open`, `article_read_50`, `share`, `save`, `search`, `device_open`, `color_change`, `internals_toggle`). Same event names on all platforms.

## Security
OWASP ASVS basics, secrets in secret store, least-privilege DB roles, signed upload URLs, malware/size checks on uploads, CSP, dependency audit in CI, audit log.

## Testing
Unit (logic), contract tests against OpenAPI, integration tests with a test database, Playwright smoke tests for web, load test of read endpoints before launch.

## Observability
Structured logs with request ids, error tracking, uptime checks, job failure alerts, AI cost metrics.
