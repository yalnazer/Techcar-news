# 08 - Features: web, Android, iOS, admin

Legend: W = website, A = Android native, I = iOS native. Phase refers to 03-ROADMAP.

## Reader features
| Feature | W | A | I | Phase |
|---|---|---|---|---|
| Home feed, categories, tags, authors | x | x | x | 1 / 5 |
| Article reading, reading mode, font size | x | x | x | 1 / 5 |
| Search with suggestions and filters | x | x | x | 1 / 5 |
| Share, deep links, copy link | x | x | x | 1 / 5 |
| Dark mode, language switch (ar/en, RTL) | x | x | x | 1 / 5 |
| Confidence tags, quick take, source box | x | x | x | 1 / 5 |
| RSS, newsletter signup | x |  |  | 1 / 6 |
| Push notifications (breaking, topics) |  | x | x | 5 |
| Save articles, reading history (local first) | x | x | x | 5 / 6 |
| Offline reading of saved/latest articles |  | x | x | 5 |
| Device pages, compare, 3D viewer | x | x | x | 3 / 5 |
| Follow brands/devices, personalized feed | x | x | x | 6 |
| Listen to article (text-to-speech) | x | x | x | 6 |
| AI "explain simply" summary (labeled) | x | x | x | 6 |
| Price drop alerts for devices | x | x | x | 6 |
| Home screen widgets (latest news) |  | x | x | 6 |
| Comments with moderation | x | x | x | 6 |
| Accounts (email, Google, Apple sign-in) | x | x | x | 6 |

## Editor/admin features (CMS)
- Roles: admin, editor, author. Draft -> in review -> published -> scheduled. Revision history.
- Rich text editor with device-card embed, quick-take block, source box, image credit fields.
- Media library with alt text, credit, license fields. SEO preview, slug/redirect manager.
- Device database editor, CSV import, variant/color manager, 3D asset uploader with validation (size, node names, license).
- Ingestion queue and AI draft review (Phase 2): approve, edit, reject, fact checklist, source link required.
- Dashboard: traffic, top stories, errors, AI cost per day, kill switch for automation.
- Ad slot manager and affiliate link manager with disclosure labels (Phase 6).
- Audit log for publish/unpublish/delete actions.

## Non-functional requirements
- Performance: Lighthouse mobile >= 90 on home/article; API p95 < 300 ms cached.
- SEO: SSR/ISR, sitemap, news sitemap, JSON-LD, canonical/hreflang.
- Reliability: staging before production, daily backups, rollback plan.
- Privacy: no tracking before consent where required; privacy-friendly analytics.
- Localization: all strings externalized; RTL tested on every screen.

## Not in MVP
Accounts, comments, personalization, paid features, user-generated content, video hosting.
