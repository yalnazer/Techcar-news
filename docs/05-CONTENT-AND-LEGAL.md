# 05 - Content, sourcing and legal rules

This is a checklist for the owner and the agent. It is not legal advice; confirm with a lawyer before launch.

## News content
- Write original articles. Never copy or lightly reword another site's article.
- Use primary sources: official press releases, company newsrooms, official social posts, regulators.
- Always credit and link the primary source. Quote only short excerpts.
- Rumor/leak articles must be labeled as rumors.
- AI may draft; a human editor approves. Label AI-assisted articles. No auto-publish.
- Search engines penalize mass low-value AI content; quality and originality matter more than volume.

## Data sources for specs
- Do NOT scrape GSMArena or similar databases. They have no open public API to my knowledge, and copying their database likely violates their terms. Verify before doing anything.
- Collect facts from manufacturer spec pages and press kits, enter them manually or via CSV import, and keep a `source_url`.
- If a bulk dataset or paid spec API is wanted later, check its license first and record it in a decision doc.

## Images
- Use press-kit images only if the press kit allows editorial use; keep credit and license in `media`.
- Never hotlink other sites' images. Own photos or licensed/free-licensed images only.

## 3D assets
- Do not use manufacturer CAD files or official renders without written permission.
- Allowed: our own parametric models, commissioned models (with contract), CC-licensed models with the license recorded in `models3d`.

## Brands and trademarks
- Brand names and logos used editorially to identify products; do not imply endorsement. Do not copy reference sites' design or branding.

## Ads and affiliate
- Label sponsored content and affiliate links clearly.

## Privacy
- MVP collects no user personal data beyond privacy-friendly analytics and newsletter emails (when added).
- Before Phase 6 accounts: privacy policy, cookie notice, data retention rules; review Saudi PDPL and GDPR.
