# 04 - Data model (PostgreSQL, draft)

Conventions: `id` uuid, `created_at`, `updated_at`, snake_case, localized text stored per locale (`*_ar`, `*_en`) or a translations table (decide in ADR).

## Editorial
- `authors`: name, slug, bio, avatar_media_id, socials
- `categories`: slug, name_ar, name_en, parent_id, kind (tech | cars)
- `tags`: slug, name_ar, name_en
- `articles`: slug, locale, title, excerpt, body (rich text), status (draft|in_review|published|scheduled|rejected), category_id, author_id, hero_media_id, source_name, source_url, ai_assisted (bool), published_at, scheduled_at, seo_title, seo_description
- `article_tags`: article_id, tag_id
- `article_devices`: article_id, device_id (mentions)
- `media`: url, alt_ar, alt_en, width, height, credit, license

## Devices
- `brands`: slug, name, country, logo_media_id
- `chipsets`: vendor, name (e.g. Snapdragon ...), cpu_summary, gpu, process_nm, release_year
- `devices`: brand_id, slug, name, device_type (phone|tablet|watch), announced_at, released_at, status, chipset_id, os, ram_options, storage_options, display_type, display_size_in, resolution, refresh_hz, battery_mah, charging_w, weight_g, height_mm, width_mm, thickness_mm, main_camera_summary, selfie_camera_summary, connectivity jsonb, extra_specs jsonb, source_notes
- `device_variants`: device_id, color_name_ar, color_name_en, hex, finish (matte|glossy|metal|titanium|other), texture_media_id, sort_order
- `models3d`: device_id, glb_url, poster_media_id, kind (parametric|licensed|cc), license, source_url, attribution, size_bytes
- `device_prices`: device_id, region, currency, amount, source_url, observed_at

## Cars (Phase 4)
- `car_makes`, `car_models`, `car_trims`: powertrain (ice|hybrid|phev|bev), battery_kwh, range_km, power_kw, torque_nm, price_from, region_availability

## Automation (Phase 2)
- `ingestion_sources`: name, type (rss|page), url, category_hint, trust_level, enabled
- `ingestion_items`: source_id, url, url_hash, title, fetched_at, raw_excerpt, status (new|drafted|skipped|duplicate)
- `ai_drafts`: item_id, article_id, model, prompt_version, tokens_in, tokens_out, cost_usd, created_at
- `audit_log`: actor, action, entity, entity_id, diff, created_at

## Rules
- Every spec value should be traceable: keep `source_notes` or `source_url`.
- Never store scraped copyrighted text/images; store facts and links.
